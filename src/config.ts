import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
    dbUrl: string
    currentUserName: string
}

function getConfigFilePath(): string {
    return path.join(os.homedir(), ".gatorconfig.json")
}

function writeConfig(cfg: Config): void {
    const rawConfig = {
        db_url: cfg.dbUrl,
        current_user_name: cfg.currentUserName
    }

    const data = JSON.stringify(rawConfig, null, 2)
    fs.writeFileSync(getConfigFilePath(), data, { encoding: "utf-8" });
}

function validateConfig(rawConfig: any) {
    if (!rawConfig.db_url || typeof rawConfig.db_url !== "string") {
        throw new Error("db_url is required in config file");
    }
    if (!rawConfig.current_user_name || typeof rawConfig.current_user_name !== "string") {
        throw new Error("current_user_name is required in config file");
    }

    const config: Config = {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name,
    };

    return config;
}

export function readConfig(): Config {
    const rawCfg = fs.readFileSync(getConfigFilePath(), "utf-8")
    return validateConfig(JSON.parse(rawCfg))
}

export function setUser(currentUserName: string) {
    const cfg = readConfig()

    cfg.currentUserName = currentUserName

    writeConfig(cfg)
}