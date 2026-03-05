const { execSync } = require("child_process");

module.exports = async function gmailSearch(query) {

  try {

    const result = execSync(
      `gog gmail search "${query}" --limit 3`
    );

    return result.toString();

  } catch (error) {

    return "Error accessing Gmail";

  }

};
