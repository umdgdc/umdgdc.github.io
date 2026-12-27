// ensures static materials and css files are copied into the build output
module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("static");
    eleventyConfig.addPassthroughCopy("style.css");
};