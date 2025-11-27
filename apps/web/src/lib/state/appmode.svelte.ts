export type AppMode = "hiring" | "hunting";

class AppModeState {
  mode = $state<AppMode>("hunting");

  setMode(newMode: AppMode) {
    this.mode = newMode;
  }

  getMode(): AppMode {
    return this.mode;
  }

  toggleMode() {
    this.mode = this.mode === "hiring" ? "hunting" : "hiring";
  }

  isHiring(): boolean {
    return this.mode === "hiring";
  }

  isHunting(): boolean {
    return this.mode === "hunting";
  }
}

export const appMode = new AppModeState();
