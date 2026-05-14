## Automated Testing with Jest and Mock Service Worker

This project demonstrates automated testing for the Dinder application using Jest, React Testing Library, Mock Service Worker, and Next.js. The purpose of this assignment was to ensure that the application behaves correctly and remains stable as new features are added.

### Project Setup and Configuration

* Installed all required testing dependencies:

  * Jest
  * React Testing Library
  * Isomorphic Fetch
  * Mock Service Worker (MSW)
* Configured Jest to work with the Next.js application by creating the necessary Jest and Next.js configuration files.
* Added a `test` script to `package.json` to run:

```bash
npx jest --watch
```

### Mocking External API Requests

To avoid making real HTTP requests during testing, Mock Service Worker was configured to intercept requests to the [Dog CEO API](https://dog.ceo/dog-api/?utm_source=chatgpt.com) endpoint:

```text
https://dog.ceo/api/breeds/image/random
```

The mocked API response returns a constant `TEST_URL` in the following format:

```json
{
  "status": "success",
  "message": "TEST_URL"
}
```

The mock server is initialized before all tests using `server.listen()` and closed after all tests using `server.close()`.

### Automated Tests Implemented

The following test cases were written in `tests/Home.test.js`:

#### 1. Title Rendering Test

Verified that the application title is rendered correctly when the Home component loads.

#### 2. Button Rendering Test

Confirmed that both **Like** and **Nope** buttons are displayed on the page.

#### 3. Image Loading Test

Checked that:

* The dog image is rendered successfully.
* The image element is present using its `data-testid`.
* The image `src` attribute matches the mocked `TEST_URL`.

### Bonus Tests

Additional tests were implemented to verify dynamic behavior:

#### 4. Like Button Reload Test

Confirmed that clicking the **Like** button fetches and displays a new dog image.

#### 5. Nope Button Reload Test

Confirmed that clicking the **Nope** button also fetches and displays a new dog image.

### Outcome

All automated tests pass successfully, validating that:

* The page renders essential UI elements correctly.
* API calls are mocked reliably.
* User interactions trigger the expected updates to the displayed dog image.

This project highlights practical experience with unit and integration testing in React and Next.js applications, including API mocking and user interaction testing.
