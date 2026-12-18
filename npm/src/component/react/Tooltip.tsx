import "./Tooltip.scss"
import { type CSSProperties, type ReactNode, type RefObject, useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

export type TooltipPlacement = "right" | "left" | "top" | "bottom"

export interface TooltipProps {
    text: string
    children: ReactNode
    placement?: TooltipPlacement
    /** 与锚点边缘的间距（px） */
    offset?: number
    disabled?: boolean
    /** 仅在 hover/focus 触发时判断是否允许显示 */
    shouldShow?: () => boolean
    /**
     * 可选外部定位锚点（如 Drawer 外框）：
     * 主轴边缘相对锚点计算，交叉轴中心仍与 trigger 对齐
     */
    anchorRef?: RefObject<HTMLElement | null>
}

interface TooltipCoords {
    top: number
    left: number
}

export function Tooltip({
    text,
    children,
    placement = "right",
    offset = 12,
    disabled = false,
    shouldShow,
    anchorRef,
}: TooltipProps) {
    const triggerRef = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)
    const [coords, setCoords] = useState<TooltipCoords | null>(null)

    const hide = useCallback(() => {
        setVisible(false)
    }, [])

    const show = useCallback(() => {
        if (disabled || !text) return
        if (shouldShow && !shouldShow()) return
        const triggerEl = triggerRef.current
        if (!triggerEl) return

        const triggerRect = triggerEl.getBoundingClientRect()
        const anchorRect = anchorRef?.current?.getBoundingClientRect() ?? triggerRect

        let top = 0
        let left = 0
        switch (placement) {
            case "right":
                top = triggerRect.top + triggerRect.height / 2
                left = anchorRect.right + offset
                break
            case "left":
                top = triggerRect.top + triggerRect.height / 2
                left = anchorRect.left - offset
                break
            case "top":
                top = anchorRect.top - offset
                left = triggerRect.left + triggerRect.width / 2
                break
            case "bottom":
                top = anchorRect.bottom + offset
                left = triggerRect.left + triggerRect.width / 2
                break
        }

        setCoords({ top, left })
        setVisible(true)
    }, [anchorRef, disabled, offset, placement, shouldShow, text])

    useEffect(() => {
        if (!visible) return
        // 使用捕获阶段监听任意滚动容器的滚动，避免浮层脱离锚点
        window.addEventListener("scroll", hide, true)
        window.addEventListener("resize", hide)
        return () => {
            window.removeEventListener("scroll", hide, true)
            window.removeEventListener("resize", hide)
        }
    }, [hide, visible])

    const positionStyle: CSSProperties | undefined = coords
        ? { top: `${coords.top}px`, left: `${coords.left}px` }
        : undefined

    return (
        <>
            <div
                ref={triggerRef}
                className="mdm-tooltip-trigger"
                onMouseEnter={show}
                onMouseLeave={hide}
                onClick={hide}
            >
                {children}
            </div>
            {coords != null &&
                createPortal(
                    <div
                        className={`mdm-tooltip mdm-tooltip--${placement}${visible ? " mdm-tooltip--visible" : ""}`}
                        style={positionStyle}
                        role="tooltip"
                        aria-hidden={!visible}
                    >
                        <span className="mdm-tooltip__label">{text}</span>
                    </div>,
                    document.body,
                )}
        </>
    )
}
