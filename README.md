## React Testing

### Types of Tests

- Unit tests
- Integration tests
- E2E tests

### Filename Conventions

- \*.test.(js, jsx, ts, tsx)
- \*.spec.(js, jsx, ts, tsx)
- Files in `__tests__` folders

### Code Coverage

A metric that can help you understand how much of your software code is tested.

#### Types of Code Coverage

- Statement coverage
- Branches coverage (if else)
- Function coverage
- Line coverage

### What to test?

- Test component renders
- Test component renders with props
- Test component renders in different states
- Test component reacts to events

### What not to test?

- Implementation details (test behavior)
- Third party code
- Code that is not important from a user point of view

### Priority Order for Queries

- getByRole
- getByLabelText
- getByPlaceholderText
- getByText
- getByDisplayValue
- getByAltText
- getByTitle
- getByTestId

### getBy, getAllBy, queryBy and queryAllBy

`getBy` or `getAllBy` returns element or array of elements and throws error if no elements are found.

`queryBy` or `queryAllBy` returns element or array of elements and returns `null` if no elements are found.

### findBy and findAllBy

#### findBy

- Returns a Promise which resolves when an element is found which matches the given query
- The promise is rejected if no element is found or if more than one element is found after a default timeout of 1000ms

#### findAllBy

- Returns a Promise which resolves to an array of elements when any elements are found which match the given query
- The promise is rejected if no elements are found after a default timeout of 1000ms

### Tools & Utilities

- Testing Playground Chrome Extension
- `logRoles` method to log elements with their roles
- `screen.debug()` to inspect dom at any point in tests

### Testing Hooks

- use `renderHook` method instead of render
- use `act` method to wrap methods that trigger state update

### Static Analysis Testing

Testing checks if your code works or not, whereas static analysis checks if it is written well or not.
