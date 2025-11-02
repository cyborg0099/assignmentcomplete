const mergeTimeRanges = require('./timeinterval');
const testCases = [
  {
    name: "Example 1",
    input: [
      [1000, 2000],
      [2500, 4000],
      [3900, 4100],
      [8000, 9000],
      [9050, 9500]
    ],
    threshold: 200,
    expected: [
      [1000, 2000],
      [2500, 4100],
      [8000, 9500]
    ]
  },
  {
    name: "Example 2",
    input: [
      [0, 10],
      [15, 20],
      [25, 30]
    ],
    threshold: 4,
    expected: [
      [0, 10],
      [15, 20],
      [25, 30]
    ]
  },
  {
    name: "Example 3",
    input: [
      [0, 10],
      [12, 15],
      [17, 25],
      [27, 35]
    ],
    threshold: 3,
    expected: [
      [0, 35]
    ]
  }
];
testCases.forEach((test, index) => {
  const result = mergeTimeRanges(test.input, test.threshold);
  console.log(`\n🧩 ${test.name} (Test ${index + 1})`);
  console.log("Input:", JSON.stringify(test.input));
  console.log("Threshold:", test.threshold);
  console.log("Output:", JSON.stringify(result));
  console.log("Expected:", JSON.stringify(test.expected));
  console.log("Test Passed:", JSON.stringify(result) === JSON.stringify(test.expected));
});
