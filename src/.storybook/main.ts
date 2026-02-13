import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  "stories": [
	  "../**/*.stories.@(js|jsx|mjs|ts|tsx)",
	  "../**/*_stories.@(js|jsx|mjs|ts|tsx)",
  ],
  "addons": ['@storybook/addon-vitest'],
  "framework": "@storybook/nextjs-vite",
  "staticDirs": [
    "..\\public"
  ]
};
export default config;