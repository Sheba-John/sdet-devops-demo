const axios = require("axios");
const { expect } = require("chai");
const fs = require("fs");

describe("API Health Check Test", () => {
  it("should return status 200", async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    expect(response.status).to.equal(200);

    // write test result to log file
    fs.appendFileSync("logs/test.log", "API test passed\n");
  });
});
