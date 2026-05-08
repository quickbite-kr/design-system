import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import type { StorybookConfig } from "@storybook/react-vite";

const projectRoot = path.resolve(__dirname, "..");
const shimsDir = path.join(__dirname, "shims");

const config: StorybookConfig = {
    stories: ["../shared/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
    staticDirs: ["../public"],
    addons: [
        "@storybook/addon-links",
        "@storybook/addon-essentials",
        "@storybook/addon-interactions",
    ],
    framework: {
        name: "@storybook/react-vite",
        options: {},
    },
    typescript: {
        check: false,
        reactDocgen: "react-docgen-typescript",
    },
    async viteFinal(config) {
        config.plugins = config.plugins ?? [];
        config.plugins.push(tailwindcss());

        config.resolve = config.resolve ?? {};
        config.resolve.alias = {
            ...(config.resolve.alias as Record<string, string> | undefined),
            "@": projectRoot,
            "@app": path.join(projectRoot, "app"),
            "@shared": path.join(projectRoot, "shared"),
            // next/* shims so DS components work without a real Next runtime
            "next/image": path.join(shimsDir, "next-image.tsx"),
            "next/link": path.join(shimsDir, "next-link.tsx"),
        };

        return config;
    },
};

export default config;
