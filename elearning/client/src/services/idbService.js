import { get, set } from 'idb-keyval';

export const saveLocal = async (key, value) => await set(key, value);
export const loadLocal = async (key) => await get(key);
