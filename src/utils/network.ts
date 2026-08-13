export interface NetworkOptions {
  /** Whether to query the remote icon search service for `search` resources */
  search: boolean;
  /** Whether to fetch `remote` resources from arbitrary URLs */
  remote: boolean;
  /** Whether to fall back to the icon search service when a resource fails to load */
  fallback: boolean;
  /** Whether to fetch remote font CSS/woff2 when embedding fonts on export */
  fonts: boolean;
}

const networkOptions: NetworkOptions = {
  search: true,
  remote: true,
  fallback: true,
  fonts: true,
};

/**
 * 配置网络访问策略，未指定的选项保持不变
 * @param options - 需要更新的选项
 * @returns 当前生效的完整配置
 * @example
 * ```js
 * // 禁用图标搜索服务与加载失败时的搜索回退
 * setNetworkOptions({ search: false, fallback: false });
 * ```
 */
export function setNetworkOptions(
  options: Partial<NetworkOptions>,
): NetworkOptions {
  Object.assign(networkOptions, options);
  return { ...networkOptions };
}

/**
 * 获取当前网络访问策略
 */
export function getNetworkOptions(): Readonly<NetworkOptions> {
  return networkOptions;
}

/**
 * 禁用所有网络访问（图标搜索、远程资源、搜索回退、远程字体），
 * 仅使用内联资源与本地字体，实现完全离线运行
 */
export function disableNetwork(): NetworkOptions {
  return setNetworkOptions({
    search: false,
    remote: false,
    fallback: false,
    fonts: false,
  });
}
