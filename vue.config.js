// The site is served from the custom domain rocketstockpicks.co.in, so files are at the root "/".
module.exports = {
  publicPath: "/",
  // Blog posts are Markdown files in src/blog: read them as plain text at build time.
  chainWebpack: (config) => {
    config.module.rule("markdown").test(/\.md$/).type("asset/source");
  },
};
