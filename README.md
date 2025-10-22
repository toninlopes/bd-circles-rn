# TDD With React Native

## Task 1 - Users see all their posts

### User Story
AS A _User_ with posts,
I WANT TO be able to see all my posts.

### Acceptance Criteria

AC #1:
* When the users launch the _App_;
* Then:
  1. The Posts screen should be displayed;
  2. The screen title is _Posts_;
  3. And the activity indicator should be displayed while fetching the GET request to https://jsonplaceholder.typicode.com/posts.

AC# 2:
* When the _App_ loads the _Posts_ screen;
* And the GET request to https://jsonplaceholder.typicode.com/posts responds successfully;
* Then:
  1. I should see the list of _Posts_;
  2. And each post has the title;
  3. And a Chevron indicator;
  4. And by clicking on the post, I should be navigated to the _Post_ details screen.

AC# 3:
* When the _App_ loads the _Posts_ screen.
* And the GET request to https://jsonplaceholder.typicode.com/posts responds successfully, but empty content;
* Then:
  1. I should see _No posts available_ copy in place of the posts list.

AC# 4:
* When the _App_ loads the _Posts_ screen.
* And the GET request to https://jsonplaceholder.typicode.com/posts responds with 500 status code error;
* Then:
  1. I should see _Internal Server Error_ copy in place of the posts list.

## Task 2 - Users see the post details

### User Story
AS A _User_ with posts,
I WANT TO be able to click on a _Post_.
SO THAT, I can see the _Post_ details.

### Acceptance Criteria

AC #1:
* When the user is on the _Posts_ screen;
* And clicks on a _Post_;
* Then:
  1. The Post Details screen should be displayed;
  2. The back button at the left top corner, and by clicking on it, I will be returned to the _Posts_ screen;
  3. The screen title is _Post_;
  4. And the activity indicator should be displayed while fetching the GET request to https://jsonplaceholder.typicode.com/posts/{postID}.

AC# 2:
* When the _App_ loads the _Post Details_ screen;
* And the GET request to https://jsonplaceholder.typicode.com/posts/{postID} responds successfully;
* Then:
  1. I should see the _Post_ title;
  2. And the _Post_ body;

AC# 4:
* When the _App_ loads the _Post Details_ screen.
* And the GET request to https://jsonplaceholder.typicode.com/posts/{postID} responds with 500 status code error;
* Then:
  1. I should see _Internal Server Error_ copy in place of the body.

