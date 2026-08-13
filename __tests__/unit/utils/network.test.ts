import { afterEach, describe, expect, it } from 'vitest';
import {
  disableNetwork,
  getNetworkOptions,
  setNetworkOptions,
} from '../../../src/utils/network';

describe('utils/network', () => {
  afterEach(() => {
    // restore defaults so tests stay isolated
    setNetworkOptions({
      search: true,
      remote: true,
      fallback: true,
      fonts: true,
    });
  });

  it('defaults to all network access enabled', () => {
    expect(getNetworkOptions()).toEqual({
      search: true,
      remote: true,
      fallback: true,
      fonts: true,
    });
  });

  it('updates only the specified options', () => {
    const result = setNetworkOptions({ search: false, fallback: false });
    expect(result).toEqual({
      search: false,
      remote: true,
      fallback: false,
      fonts: true,
    });
    expect(getNetworkOptions().remote).toBe(true);
  });

  it('disableNetwork turns everything off', () => {
    const result = disableNetwork();
    expect(result).toEqual({
      search: false,
      remote: false,
      fallback: false,
      fonts: false,
    });
    expect(getNetworkOptions()).toEqual(result);
  });

  it('returns a snapshot copy from setNetworkOptions', () => {
    const result = setNetworkOptions({ remote: false });
    result.remote = true;
    expect(getNetworkOptions().remote).toBe(false);
  });
});
