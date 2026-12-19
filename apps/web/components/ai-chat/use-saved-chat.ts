import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import {
  builtinAgents,
  normalizeSavedChat,
  savedSchema,
  type SavedChat,
} from '@personal-design/ai-chat';

const STORAGE_KEY = 'personal-design:ai-chat:v3';
const emptyStore: SavedChat = {
  agents: [...builtinAgents],
  conversations: [],
};

/**
 * 本机持久化的智能体与会话。浏览器存储在 hydration 后读取（服务端与首帧一致），
 * 首次成功载入后经 `onLoad` 交还初始数据；`ready` 起才开始持久化。
 */
export function useSavedChat(
  onLoad: (initial: SavedChat) => void,
  busy: boolean,
): {
  saved: SavedChat;
  setSaved: Dispatch<SetStateAction<SavedChat>>;
  storageError: string;
} {
  const [saved, setSaved] = useState<SavedChat>(emptyStore);
  const [storageError, setStorageError] = useState('');
  const [ready, setReady] = useState(false);
  const onLoadRef = useRef(onLoad);
  const latestSaved = useRef(saved);
  const dirty = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    onLoadRef.current = onLoad;
  }, [onLoad]);

  useEffect(() => {
    latestSaved.current = saved;
  }, [saved]);

  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
      let initial = emptyStore;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) initial = savedSchema.parse(JSON.parse(raw));
      } catch {
        setStorageError('本机历史记录无法读取，本次对话仍可使用。');
      }
      initial = normalizeSavedChat(initial);
      setSaved(initial);
      setReady(true);
      onLoadRef.current(initial);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!ready || storageError) return;
    const flush = () => {
      clearTimeout(timer.current);
      timer.current = undefined;
      if (!dirty.current) return;
      dirty.current = false;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(latestSaved.current));
      } catch {
        setStorageError('浏览器存储不可用，本次更新暂未保存，请保留当前页面。');
      }
    };
    const onHidden = () => {
      if (document.hidden) flush();
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onHidden);
    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onHidden);
      flush();
    };
  }, [ready, storageError]);

  useEffect(() => {
    if (!ready || storageError) return;
    dirty.current = true;
    clearTimeout(timer.current);
    const delay = busy ? 500 : 120;
    timer.current = setTimeout(() => {
      timer.current = undefined;
      if (!dirty.current) return;
      dirty.current = false;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(latestSaved.current));
      } catch {
        setStorageError('浏览器存储不可用，本次更新暂未保存，请保留当前页面。');
      }
    }, delay);
  }, [saved, busy, ready, storageError]);

  return { saved, setSaved, storageError };
}
