export class DelayToNextFrame {

    private frameId: number | null = null

    delay(callback: () => void) {
        this.cancelPendingAction()
        this.frameId = requestAnimationFrame(() => {
            this.frameId = requestAnimationFrame(() => {
                callback()
                this.frameId = null
            })
        })
    }

    cancelPendingAction() {
        if (this.frameId) {
            cancelAnimationFrame(this.frameId)
            this.frameId = null
        }
    }

    hasPending() {
        return this.frameId != null
    }
}