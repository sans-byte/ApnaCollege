const mongoose = require('mongoose');
const Topic = require('./models/Topic');
const dotenv = require('dotenv');

dotenv.config();

const DSA_TOPICS = [
  {
    topicName: 'Arrays',
    problems: [
      {
        title: 'Two Sum',
        youtubeLink: 'https://www.youtube.com/watch?v=KLlXCFG5TnA',
        practiceLink: 'https://leetcode.com/problems/two-sum/',
        articleLink: 'https://www.geeksforgeeks.org/given-an-array-a-and-a-number-x-check-for-pair-in-a-with-sum-as-x/',
        difficulty: 'Easy'
      },
      {
        title: 'Best Time to Buy and Sell Stock',
        youtubeLink: 'https://www.youtube.com/watch?v=1pkOgXD63yU',
        practiceLink: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
        articleLink: 'https://www.geeksforgeeks.org/best-time-to-buy-and-sell-stock/',
        difficulty: 'Easy'
      },
      {
        title: 'Contains Duplicate',
        youtubeLink: 'https://www.youtube.com/watch?v=3OamzN90kPg',
        practiceLink: 'https://leetcode.com/problems/contains-duplicate/',
        articleLink: 'https://www.geeksforgeeks.org/find-duplicates-in-on-time-and-constant-extra-space/',
        difficulty: 'Easy'
      },
      {
        title: 'Product of Array Except Self',
        youtubeLink: 'https://www.youtube.com/watch?v=bNvIQI2wAjk',
        practiceLink: 'https://leetcode.com/problems/product-of-array-except-self/',
        articleLink: 'https://www.geeksforgeeks.org/a-product-array-puzzle/',
        difficulty: 'Medium'
      },
      {
        title: 'Maximum Subarray',
        youtubeLink: 'https://www.youtube.com/watch?v=5WZl3MMT0Eg',
        practiceLink: 'https://leetcode.com/problems/maximum-subarray/',
        articleLink: 'https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/',
        difficulty: 'Easy'
      }
    ]
  },
  {
    topicName: 'Linked Lists',
    problems: [
      {
        title: 'Reverse Linked List',
        youtubeLink: 'https://www.youtube.com/watch?v=G0_I-ZF0S38',
        practiceLink: 'https://leetcode.com/problems/reverse-linked-list/',
        articleLink: 'https://www.geeksforgeeks.org/reverse-a-linked-list/',
        difficulty: 'Easy'
      },
      {
        title: 'Linked List Cycle',
        youtubeLink: 'https://www.youtube.com/watch?v=gBTe7lFR3vc',
        practiceLink: 'https://leetcode.com/problems/linked-list-cycle/',
        articleLink: 'https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/',
        difficulty: 'Easy'
      },
      {
        title: 'Merge Two Sorted Lists',
        youtubeLink: 'https://www.youtube.com/watch?v=XIdigk956u0',
        practiceLink: 'https://leetcode.com/problems/merge-two-sorted-lists/',
        articleLink: 'https://www.geeksforgeeks.org/merge-two-sorted-linked-lists/',
        difficulty: 'Easy'
      },
      {
        title: 'Remove Nth Node From End',
        youtubeLink: 'https://www.youtube.com/watch?v=XVuQxVej6y8',
        practiceLink: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
        articleLink: 'https://www.geeksforgeeks.org/remove-nth-node-from-end-of-the-linked-list/',
        difficulty: 'Medium'
      }
    ]
  },
  {
    topicName: 'Trees',
    problems: [
      {
        title: 'Maximum Depth of Binary Tree',
        youtubeLink: 'https://www.youtube.com/watch?v=hTM3phVI6YQ',
        practiceLink: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
        articleLink: 'https://www.geeksforgeeks.org/find-the-maximum-depth-or-height-of-a-tree/',
        difficulty: 'Easy'
      },
      {
        title: 'Same Tree',
        youtubeLink: 'https://www.youtube.com/watch?v=vRbbcKXCxOw',
        practiceLink: 'https://leetcode.com/problems/same-tree/',
        articleLink: 'https://www.geeksforgeeks.org/write-c-code-to-determine-if-two-trees-are-identical/',
        difficulty: 'Easy'
      },
      {
        title: 'Invert Binary Tree',
        youtubeLink: 'https://www.youtube.com/watch?v=OnSn2XEQ4MY',
        practiceLink: 'https://leetcode.com/problems/invert-binary-tree/',
        articleLink: 'https://www.geeksforgeeks.org/write-an-efficient-c-function-to-convert-a-tree-into-its-mirror-tree/',
        difficulty: 'Easy'
      },
      {
        title: 'Validate Binary Search Tree',
        youtubeLink: 'https://www.youtube.com/watch?v=s6ATEkipzow',
        practiceLink: 'https://leetcode.com/problems/validate-binary-search-tree/',
        articleLink: 'https://www.geeksforgeeks.org/a-program-to-check-if-a-binary-tree-is-bst-or-not/',
        difficulty: 'Medium'
      }
    ]
  },
  {
    topicName: 'Dynamic Programming',
    problems: [
      {
        title: 'Fibonacci Number',
        youtubeLink: 'https://www.youtube.com/watch?v=oBt53YbR9Kk',
        practiceLink: 'https://leetcode.com/problems/fibonacci-number/',
        articleLink: 'https://www.geeksforgeeks.org/program-for-nth-fibonacci-number/',
        difficulty: 'Easy'
      },
      {
        title: 'Climbing Stairs',
        youtubeLink: 'https://www.youtube.com/watch?v=Y0lT9Fck7qI',
        practiceLink: 'https://leetcode.com/problems/climbing-stairs/',
        articleLink: 'https://www.geeksforgeeks.org/count-ways-reach-nth-stair/',
        difficulty: 'Easy'
      },
      {
        title: 'Coin Change',
        youtubeLink: 'https://www.youtube.com/watch?v=H9bfqozjoqs',
        practiceLink: 'https://leetcode.com/problems/coin-change/',
        articleLink: 'https://www.geeksforgeeks.org/coin-change-dp-7/',
        difficulty: 'Medium'
      },
      {
        title: 'Longest Increasing Subsequence',
        youtubeLink: 'https://www.youtube.com/watch?v=cjWnW0hdF1Y',
        practiceLink: 'https://leetcode.com/problems/longest-increasing-subsequence/',
        articleLink: 'https://www.geeksforgeeks.org/longest-increasing-subsequence-dp-3/',
        difficulty: 'Medium'
      }
    ]
  },
  {
    topicName: 'Graphs',
    problems: [
      {
        title: 'Number of Islands',
        youtubeLink: 'https://www.youtube.com/watch?v=pV2kpPD66nE',
        practiceLink: 'https://leetcode.com/problems/number-of-islands/',
        articleLink: 'https://www.geeksforgeeks.org/find-number-of-islands/',
        difficulty: 'Medium'
      },
      {
        title: 'Clone Graph',
        youtubeLink: 'https://www.youtube.com/watch?v=mQeF6bN8hMk',
        practiceLink: 'https://leetcode.com/problems/clone-graph/',
        articleLink: 'https://www.geeksforgeeks.org/clone-an-undirected-graph/',
        difficulty: 'Medium'
      },
      {
        title: 'Course Schedule',
        youtubeLink: 'https://www.youtube.com/watch?v=EgI5nU9etnU',
        practiceLink: 'https://leetcode.com/problems/course-schedule/',
        articleLink: 'https://www.geeksforgeeks.org/detect-cycle-in-a-directed-graph/',
        difficulty: 'Medium'
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dsa-sheet');
    console.log('Connected to MongoDB for seeding...');

    // Clear existing topics
    await Topic.deleteMany({});
    console.log('Cleared existing topics');

    // Insert new topics
    await Topic.insertMany(DSA_TOPICS);
    console.log('✅ Database seeded successfully with DSA topics');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = { DSA_TOPICS, seedDatabase };