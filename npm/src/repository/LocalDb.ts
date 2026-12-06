import { MaterialExpressiveScheme } from "../util/material"

export class LocalDb {
    KEY_FIXED_TOPBAR = "fixedTopbar"
    KEY_HANDWRITTEN_FONT = "handwrittenFont"
    KEY_NOTO_SERIF_SC_FONT = "notoSerifSCFont"
    KEY_THEME = "theme"
    KEY_LENS_BIGGER_PICTURE = "lensBiggerPicture"
    KEY_HIDE_STATUS_BAR_BG = "hideStatusBarBg"
    KEY_AUTH = "auth"
    KEY_THEME_EXPRESSIVE = "themeExpressive"
    KEY_THEME_EXPRESSIVE_SCHEME = "themeExpressiveScheme"
    KEY_THEME_COLORFUL = "themeColorful"
    KEY_DRAWER_SPLIT_ON_LARGE_SCREEN = "drawerSplitOnLargeScreen"
    KEY_DRAWER_OPENED = "drawerOpened"

    VALUE_THEME_DARK = "dark"
    VALUE_THEME_LIGHT = "light"
    VALUE_THEME_AUTO = "auto"

    saveBoolean(key: string, value: boolean) {
        this.saveString(key, String(value))
    }

    getBoolean(key: string): boolean | null {
        // 默认为false
        const value = this.getString(key)
        if (value == null || value == "") return null
        return value === "true";
    }

    saveString(key: string, value: string) {
        localStorage.setItem(key, value)
    }

    getString(key: string): string | null {
        return localStorage.getItem(key)
    }

    saveFixedTopbar(on: boolean) {
        this.saveBoolean(this.KEY_FIXED_TOPBAR, on)
    }

    getFixedTopbar(): boolean {
        return this.getBoolean(this.KEY_FIXED_TOPBAR) ?? false
    }

    saveHandwritingFont(on: boolean) {
        this.saveBoolean(this.KEY_HANDWRITTEN_FONT, on)
    }

    getHandWritingFont(): boolean {
        return this.getBoolean(this.KEY_HANDWRITTEN_FONT) ?? false
    }

    saveNotoSerifSCFont(on: boolean) {
        this.saveBoolean(this.KEY_NOTO_SERIF_SC_FONT, on)
    }

    /**
     * 获取思源宋体设置，默认开启
     */
    getNotoSerifSCFont(): boolean {
        return this.getBoolean(this.KEY_NOTO_SERIF_SC_FONT) ?? false
    }

    getTheme(): string {
        return this.getString(this.KEY_THEME) ?? this.VALUE_THEME_AUTO
    }

    saveTheme(theme: string) {
        this.saveString(this.KEY_THEME, theme)
    }

    getAutoTheme(): boolean {
        return this.getTheme() === this.VALUE_THEME_AUTO
    }

    saveLensBiggerPicture(on: boolean) {
        this.saveBoolean(this.KEY_LENS_BIGGER_PICTURE, on)
    }

    getLensBiggerPicture(): boolean {
        return this.getBoolean(this.KEY_LENS_BIGGER_PICTURE) ?? false
    }

    saveHideStatusBarBg(on: boolean) {
        this.saveBoolean(this.KEY_HIDE_STATUS_BAR_BG, on)
    }

    getHideStatusBarBg(): boolean {
        return this.getBoolean(this.KEY_HIDE_STATUS_BAR_BG) ?? true
    }

    saveAuth(current: string) {
        this.saveString(this.KEY_AUTH, current)
    }

    getAuth(): string | null {
        return this.getString(this.KEY_AUTH)
    }

    saveThemeExpressive(current: boolean) {
        this.saveBoolean(this.KEY_THEME_EXPRESSIVE, current)
    }

    getThemeExpressive(): boolean {
        return this.getBoolean(this.KEY_THEME_EXPRESSIVE) ?? false
    }

    saveThemeExpressiveScheme(current: MaterialExpressiveScheme) {
        this.saveString(this.KEY_THEME_EXPRESSIVE_SCHEME, current)
    }

    getThemeExpressiveScheme(): string {
        return this.getString(this.KEY_THEME_EXPRESSIVE_SCHEME) ?? MaterialExpressiveScheme.TonalSpot
    }

    saveThemeColorful(current: boolean) {
        this.saveBoolean(this.KEY_THEME_COLORFUL, current)
    }

    getThemeColorful(): boolean {
        return this.getBoolean(this.KEY_THEME_COLORFUL) ?? false
    }

    saveDrawerSplitOnLargeScreen(current: boolean) {
        this.saveBoolean(this.KEY_DRAWER_SPLIT_ON_LARGE_SCREEN, current)
    }

    getDrawerSplitOnLargeScreen(): boolean {
        return this.getBoolean(this.KEY_DRAWER_SPLIT_ON_LARGE_SCREEN) ?? false
    }

    saveDrawerOpened(current: boolean) {
        this.saveBoolean(this.KEY_DRAWER_OPENED, current)
    }

    getDrawerOpened(): boolean {
        return this.getBoolean(this.KEY_DRAWER_OPENED) ?? false
    }
}

let localRepository: LocalDb | undefined

export function initLocalRepository() {
    localRepository = new LocalDb()
}

export function getLocalRepository(): LocalDb {
    if (localRepository == null) {
        initLocalRepository()
    }
    return localRepository!!
}