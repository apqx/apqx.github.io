import "./Snackbar.scss";
import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { consoleError } from "../../util/log";
import type { IAnimationController } from "../animation/IAnimationController";
import { FadeAnimationController } from "../animation/FadeAnimationController";
import { DelayToTimeGap } from "../base/DelayToTimeGap";

export enum Length {
    SHORT = 4000, DEFAULT = 5000
}

interface props {
    text: string
    length: Length
}

export function Snackbar(props: props) {
    const containerRef = useRef<HTMLDivElement>(null)
    const animationControllerRef = useRef<IAnimationController | null>(null)
    const delayTaskRef = useRef<DelayToTimeGap | null>(null)

    useEffect(() => {
        const rootE = containerRef.current as HTMLElement
        animationControllerRef.current = new FadeAnimationController(rootE)
        delayTaskRef.current = new DelayToTimeGap(props.length)
        return () => {
            animationControllerRef.current?.destroy()
            delayTaskRef.current?.cancelPendingAction()
        }
    }, [props.length])

    useEffect(() => {
        animationControllerRef.current?.toggleOpen(true)
        delayTaskRef.current?.delay(() => {
            animationControllerRef.current?.toggleOpen(false)
        })
    })

    return (
        <aside ref={containerRef} className="mdm-snackbar fade">
            <div className="mdm-snackbar-container-for-flex">
                <div className="mdm-snackbar__surface">
                    <div className="mdm-snackbar__label">
                        <span>{props.text}</span>
                    </div>
                </div>
            </div>
        </aside>
    )

}

let root: Root | null = null

export function showSnackbar(_text: string, _length: Length = Length.SHORT) {
    // 如果此时html还未加载完成，确实可能出现为null的情况
    if (document.readyState === "loading") return
    if (root == null) {
        const snackbarContainerE = document.querySelector("#snackbar_container")
        if (snackbarContainerE == null) {
            consoleError("Snackbar container not found")
            return
        }
        root = createRoot(snackbarContainerE)
    }
    root.render(
        <Snackbar text={_text} length={_length} />
    )
}