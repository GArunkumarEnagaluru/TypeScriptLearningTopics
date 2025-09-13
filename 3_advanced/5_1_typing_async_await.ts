/**
 * Typing async/await
 */

async function fetchData(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data fetched!");
    }, 1000);
  });
}

async function processData() {
  const data = await fetchData();
  console.log("Processed data:", data.toUpperCase());
}

processData();
