const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  webpack: {
    configure: (config) => {
      // ⚡ Faster source maps in dev
      config.devtool = "eval-cheap-module-source-map";

      // ⚡ Cache build artifacts
      config.cache = {
        type: "filesystem",
      };

      config.output.publicPath = "auto";

      config.plugins.push(
        new ModuleFederationPlugin({
          name: "shell",
          filename: "remoteEntry.js",
          remotes: {
            mfe1: "mfe1@http://localhost:3001/remoteEntry.js",
            mfe2: "mfe2@http://localhost:3002/remoteEntry.js",
          },
          exposes: {
            "./store": "./src/store.js",
            "./constant": "./src/constant.js",
          },
          shared: {
            react: { singleton: true, requiredVersion: "^18.2.0" },
            "react-dom": { singleton: true, requiredVersion: "^18.2.0" },

            // Optional: Uncomment only if needed
            // "@mui/material": { singleton: true, requiredVersion: "^5.13.5" },
            // "@emotion/react": { singleton: true, requiredVersion: "^11.10.5" },
            // "@emotion/styled": { singleton: true, requiredVersion: "^11.10.5" },
            // "react-router-dom": { singleton: true, requiredVersion: "^6.14.1" },
            // history: { singleton: true, requiredVersion: "^5.3.0" },
            // redux: { singleton: true, requiredVersion: "^4.2.0" },
            // "react-redux": { singleton: true, requiredVersion: "^9.2.0" },
          },
        })
      );

      return config;
    },
  },
};
