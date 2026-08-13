import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadRemoteResource } from '../../../src/resource/loaders/remote';
import { loadSearchResource } from '../../../src/resource/loaders/search';
import { setNetworkOptions } from '../../../src/utils/network';

describe('resource loaders respect network options', () => {
  afterEach(() => {
    setNetworkOptions({
      search: true,
      remote: true,
      fallback: true,
      fonts: true,
    });
    vi.restoreAllMocks();
  });

  it('loadSearchResource returns null and does not fetch when search disabled', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    setNetworkOptions({ search: false });

    const result = await loadSearchResource('cat');

    expect(result).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('loadRemoteResource returns null and does not fetch when remote disabled', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    setNetworkOptions({ remote: false });

    const result = await loadRemoteResource('https://example.com/a.svg');

    expect(result).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
