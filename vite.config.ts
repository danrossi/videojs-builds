import path, { resolve } from "path";
import { defineConfig } from "vite";

import htmlpkg from "./node_modules/@videojs/html/package.json" with { type: "json" };

export interface PackageJson {
  name: string;
  version: string;
  license: string;
  author: string;
  description: string;
  [key: string]: any; // Allows other unknown package.json properties
}

export function createBanner(
  pkg: PackageJson,
  moduleDesc: string = "",
): string {
  const date = new Date();
  return `/*! ${pkg.name} - v${pkg.version} - ${date.toDateString()}
 * ${pkg.description}
 * ${moduleDesc}
 * Copyright (c) ${date.getFullYear()} ${pkg.author}
 * Released under ${pkg.license} license
 */`;
}

const aliases = {};

interface ConfigMap {
  [key: string]: any | undefined;
}

const config: ConfigMap = {
  html: {
    entry: resolve(import.meta.dirname, "./src/html.ts"),
    pkg: htmlpkg,
  },
  player: {
    entry: resolve(import.meta.dirname, "./src/player.ts"),
    pkg: htmlpkg,
  },
  hlsjs: {
    entry: resolve(import.meta.dirname, "./src/hlsjs.ts"),
    pkg: htmlpkg,
  },
  shaka: {
    entry: resolve(import.meta.dirname, "./src/shaka.ts"),
    pkg: htmlpkg,
  },
};

const currentConfig =
  process.env.LIB_NAME && config[process.env.LIB_NAME as string];
if (currentConfig === undefined) {
  throw new Error("LIB_NAME is not defined or is not valid");
}

let rootDir = "./build";

if (process.env.ROOT_DIR) {
  rootDir = process.env.ROOT_DIR;
}

const packageInfo: PackageJson = {
  author: "Video.JS",
  license: htmlpkg.license,
  description: currentConfig.pkg.description,
  version: currentConfig.pkg.version,
  name: currentConfig.pkg.name,
};

export default defineConfig({
  root: ".",
  envDir: resolve(import.meta.dirname),
  plugins: [],
  //resolve: {
  //  alias: aliases,
  //},
  build: {
    //minify: 'terser',
    //minify: true,
    minify: false,
    outDir: resolve(import.meta.dirname, rootDir),
    sourcemap: false,
    license: {
      fileName: "license.md",
    },
    emptyOutDir: false,
    lib: {
      //entry: ['src/moq-lib.js'],
      ...currentConfig,
      fileName: (format, entryName) => {
        let postfix = "module";
        if (format === "iife") postfix = "min";
        return `videojs-${entryName}.${postfix}.js`;
      },
      name: "videojs.html",
      formats: ["es", "iife"],
    },
    rolldownOptions: {
      resolve: {
        alias: aliases,
      },
      output: {
        extend: true,
        // Inlines dynamic imports to prevent separate chunk files
        codeSplitting: false,
        //legalComments: 'inline',
        /*comments: {
          legal: true,
        },*/
        postBanner: createBanner(packageInfo, process.env.LIB_NAME),
        comments: false,
        /*minify: {
          mangle: true,
          compress: true,
        },*/
      },
    },
  },
  server: {
    // TODO: properly support HMR
    hmr: false,
  },
  optimizeDeps: {
    //include: ['@moq/ui-core'],
    // No idea why this needs to be done, but I don't want to figure it out.
    //exclude: ["@libav.js/variant-opus-af", "@moq/publish"],
    //exclude: ['@libav.js/variant-opus-af', '@moq/watch', '@moq/publish'],
  },
});
