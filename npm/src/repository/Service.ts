import { consoleInfo } from "../util/log";
import { getAssetsHost, getPrivateAssetsHost } from "../util/tools";

let service: Service | null = null;

// 控制是否使用 localhost 作为服务端，方便调试
export const SERVICE_DEBUG_MODE_AUTO = 0
export const SERVICE_DEBUG_MODE_ON = 1
export const SERVICE_DEBUG_MODE_OFF = 2

export interface ServiceConfig {
    abortSignal?: AbortSignal
}

class Service {
    /**
     * 获取指定 tag 的分页数据
     * @param tag 标签
     * @param page 从 1 开始
     * @returns Response 成功 body 的数据类型是 ApiPost 对应的 JSON
     */
    getPostsByTag(config: ServiceConfig, tag: string, page: number): Promise<Response> {
        const url = getBaseUrl() + "/paginate/tags/" + getFormattedUrlFragment(tag) + "/page-" + page + ".json"
        const request = new Request(url, {
            method: "GET"
        })
        consoleInfo("GetPostsByTag " + url)
        return fetch(request, { signal: config.abortSignal, cache: "no-cache" })
    }

    /**
    * 获取指定 category 的分页数据
    * @param category 分类
    * @param page 从 1 开始
    * @returns Response 成功 body 的数据类型是 ApiPost 对应的 JSON
    */
    getPostsByCategory(config: ServiceConfig, category: string, page: number): Promise<Response> {
        let baseUrl = getBaseUrl()
        if (category == "share") {
            baseUrl = getPrivateBaseUrl()
        }
        const url = baseUrl + "/paginate/categories/" + getFormattedUrlFragment(category) + "/page-" + page + ".json"
        const request = new Request(url, {
            method: "GET",
        })
        consoleInfo("GetPostsByCategory " + url)
        return fetch(request, { signal: config.abortSignal, cache: "no-cache" })
    }

    /**
    * 通过指定 url 获取分页数据
    * @returns Response 成功 body 的数据类型是 ApiPost 对应的 JSON
    */
    getPostsByUrl(config: ServiceConfig, url: string): Promise<Response> {
        if (!url.startsWith("http")) {
            if (url.includes("/categories/share/")) {
                url = getPrivateAssetsHost() + url
            } else {
                url = getAssetsHost() + url
            }
        }

        const request = new Request(url, {
            method: "GET",
        })
        consoleInfo("GetPostsByUrl " + url)
        return fetch(request, { signal: config.abortSignal, cache: "no-cache" })
    }

    /**
    * 获取指定 category 的置顶文章
    * @param category 分类
    * @returns Response 成功 body 的数据类型是 ApiPost 对应的 JSON
    */
    getPinnedPostsByCategory(config: ServiceConfig, category: string): Promise<Response> {
        const url = getBaseUrl() + "/pinned/" + category + ".json"
        const request = new Request(url, {
            method: "GET",
        })
        consoleInfo("GetPinnedPostsByCategory " + url)
        return fetch(request, { signal: config.abortSignal, cache: "default" })
    }

    /**
    * 获取指定 category 的索引页封面图
    * @param category 分类
    * @returns Response 成功 body 的数据类型是 ApiCover 对应的 JSON
    */
    getCoverByCategory(config: ServiceConfig, category: string): Promise<Response> {
        const url = getBaseUrl() + "/cover/" + category + ".json"
        const request = new Request(url, {
            method: "GET",
        })
        consoleInfo("GetCoverByCategory " + url)
        return fetch(request, { signal: config.abortSignal, cache: "default" })
    }

    /**
     * 获取短链映射
     * @returns Response 成功 body 的数据类型是 ApiUrlMap 对应的 JSON
     */
    getUrlMap(config: ServiceConfig): Promise<Response> {
        const url = getBaseUrl() + "/url-map.json"
        const request = new Request(url, {
            method: "GET"
        })
        consoleInfo("GetUrlMap " + url)
        return fetch(request, { signal: config.abortSignal, cache: "no-cache" })
    }

    /**
     * 获取透镜搜索的过滤条件数据
     * @returns Response 成功 body 的数据类型是 ApiLensFilterTemplate 对应的 JSON
     */
    getLensSearchFilters(config: ServiceConfig): Promise<Response> {
        const url = getBaseUrl() + "/lens-search-filter.json"
        const request = new Request(url, {
            method: "GET"
        })
        consoleInfo("GetLensSearchFilters " + url)
        return fetch(request, { signal: config.abortSignal, cache: "default" })
    }
}

function getBaseUrl(): string {
    const baseUrl = getAssetsHost() + "/assets/api"
    return baseUrl
}

function getPrivateBaseUrl(): string {
    const baseUrl = getPrivateAssetsHost() + "/assets/api"
    return baseUrl
}

/**
 * Jekyll 生成的分页文件名会把 Tag、Category 中一些字符替换为 -，需做相应的处理
 */
function getFormattedUrlFragment(str: string): string {
    const regex = new RegExp("[·_]")
    return str.replace(regex, "-").toLowerCase()
}

export function getServiceInstance(): Service {
    if (service == null) {
        service = new Service()
    }
    return service
}