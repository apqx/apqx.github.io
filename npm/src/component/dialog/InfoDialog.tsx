import "./InfoDialog.scss"
import { useCallback, useEffect, useState } from "react"
import { useDebouncedResize } from "../react/tools/useDebouncedResize"
import { BaseDialog, getDialogController, INFO_DIALOG_WRAPPER_ID, showDialog, type BaseDialogOpenProps } from "./BaseDialog"
import { getChromeVersion } from "../../util/tools"
import { Tag } from "../react/Tag"
import { List } from "../react/List"
import { getLocalRepository } from "../../repository/LocalDb"
import { getEventEmitter } from "../base/EventBus"
import { MaterialExpressiveScheme } from "../../util/material"


function InfoDialog(props: BaseDialogOpenProps) {
    const [chromeVersion, setChromeVersion] = useState<string | null>(null)

    useEffect(() => {
        getChromeVersion().then(version => setChromeVersion(version))
    }, [])

    // 监听窗口尺寸变化，触发组件刷新
    useDebouncedResize(document.body)

    const clearLocalStorage = useCallback(() => {
        localStorage.clear()
    }, [])

    const refreshPage = useCallback(() => {
        window.location.reload()
    }, [])

    const setColorful = useCallback((colorful: boolean) => {
        getLocalRepository().saveThemeColorful(colorful)
        getEventEmitter().emit("applyNewTheme", {
            theme: null,
            showToast: false
        })
    }, [])

    const setExpressiveScheme = useCallback((scheme: MaterialExpressiveScheme) => {
        getLocalRepository().saveThemeExpressiveScheme(scheme)
        getEventEmitter().emit("applyNewTheme", {
            theme: null,
            showToast: false
        })
    }, [])

    return (
        <BaseDialog dialogControllerRef={props.dialogControllerRef} fixedWidth={false}>
            <div className="info-dialog-content">
                <h2 className="as-p-head">Information</h2>
                <p>
                    Chromium: {chromeVersion ?? "unknown"}<br />
                    Window: {window.innerWidth} x {window.innerHeight}<br />
                    Insets top: {getComputedStyle(document.body).getPropertyValue('--safe-area-inset-top')}<br />
                    Insets bottom: {getComputedStyle(document.body).getPropertyValue('--safe-area-inset-bottom')}<br />
                    Insets left: {getComputedStyle(document.body).getPropertyValue('--safe-area-inset-left')}<br />
                    Insets right: {getComputedStyle(document.body).getPropertyValue('--safe-area-inset-right')}
                </p>
                <h2 className="as-p-head">Actions</h2>
                <div className="mdm-chip-group">
                    <Tag text="Clear cookies" onClick={clearLocalStorage} />
                    <Tag text="Refresh page" onClick={refreshPage} />
                    <Tag text="Set colorful" onClick={() => { setColorful(true) }} />
                    <Tag text="Clear colorful" onClick={() => { setColorful(false) }} />
                    <Tag text="Set expressive tonalSpot" onClick={() => { setExpressiveScheme(MaterialExpressiveScheme.TonalSpot) }} />
                    <Tag text="Set expressive neutral" onClick={() => { setExpressiveScheme(MaterialExpressiveScheme.Neutral) }} />
                </div>
                <h2 className="as-p-head">Sites</h2>
                <List oneLine={false} items={[
                    {
                        title: "Main on aliyun hongkong", description: "https://mudan.me",
                        link: "https://mudan.me", newPage: false
                    },
                    {
                        title: "Mirror on cloudflare", description: "https://mirror.mudan.me",
                        link: "https://mirror.mudan.me", newPage: false
                    },
                    {
                        title: "Alpha on cloudflare", description: "https://alpha.mudan.me",
                        link: "https://alpha.mudan.me", newPage: false
                    },
                    {
                        title: "Alpha dev on cloudflare", description: "https://dev.mudan.pages.dev",
                        link: "https://dev.mudan.pages.dev", newPage: false
                    },
                ]} />
                <h2 className="as-p-head">Links</h2>
                <List oneLine={false} items={[
                    {
                        title: "Share", description: document.location.origin + "/share",
                        link: "/share", newPage: false
                    },
                    {
                        title: "Sitemap", description: document.location.origin + "/sitemap.xml",
                        link: "/sitemap.xml", newPage: false
                    },
                    {
                        title: "Font", description: document.location.origin + "/page/font.html",
                        link: "/page/font.html", newPage: false
                    },
                ]} />
                <h2 className="as-p-head">Chrome dev</h2>
                <List oneLine={false} items={[
                    {
                        title: "DevTools", description: "chrome://inspect/#devices",
                        link: "chrome://inspect/#devices", newPage: false
                    },
                    {
                        title: "NetInternals", description: "chrome://net-internals/#dns",
                        link: "chrome://net-internals/#dns", newPage: false
                    },
                ]} />
            </div>
        </BaseDialog>
    )
}

export function showInfoDialog() {
    const id = INFO_DIALOG_WRAPPER_ID
    const dialogControllerRef = getDialogController(id)
    showDialog(<InfoDialog dialogControllerRef={dialogControllerRef} />, id)
    if (dialogControllerRef.current) {
        dialogControllerRef.current.open()
    }
}