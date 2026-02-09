---
title: "React Hooks: A Deep Dive into Modern React Development"
date: "2024-03-05"
author: "David Kim"
excerpt: "Master React Hooks with this comprehensive guide covering useState, useEffect, custom hooks, and advanced patterns for building robust applications."
---

# React Hooks: A Deep Dive

React Hooks revolutionized how we write React components. Let's explore the most important hooks and learn how to use them effectively.

## Why Hooks?

Before hooks, we had to use class components for state and lifecycle methods. Hooks allow us to:

- Use state in functional components
- Share stateful logic between components
- Split complex components into smaller functions
- Avoid wrapper hell from HOCs and render props

## Essential Hooks

### useState

The most basic hook for managing component state:

```javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

**Key Points:**
- State updates are asynchronous
- Use functional updates when new state depends on old state
- Multiple state variables are better than one complex object

### useEffect

Handle side effects in your components:

```javascript
import { useEffect, useState } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      const response = await fetch(`/api/users/${userId}`);
      const data = await response.json();
      setUser(data);
    }

    fetchUser();
  }, [userId]); // Re-run when userId changes

  return user ? <div>{user.name}</div> : <div>Loading...</div>;
}
```

**Dependency Array Rules:**
- Empty array `[]` - runs once on mount
- No array - runs after every render
- With dependencies `[dep1, dep2]` - runs when dependencies change

### useContext

Access context values without prop drilling:

```javascript
import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function ThemedButton() {
  const theme = useContext(ThemeContext);
  
  return (
    <button className={`btn-${theme}`}>
      Themed Button
    </button>
  );
}
```

### useRef

Access DOM elements or persist values across renders:

```javascript
import { useRef, useEffect } from 'react';

function TextInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} type="text" />;
}
```

## Advanced Hooks

### useMemo

Memoize expensive computations:

```javascript
import { useMemo } from 'react';

function ExpensiveComponent({ data }) {
  const processedData = useMemo(() => {
    return data.map(item => expensiveOperation(item));
  }, [data]);

  return <div>{processedData.length} items</div>;
}
```

### useCallback

Memoize callback functions:

```javascript
import { useCallback, useState } from 'react';

function ParentComponent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []); // Function reference stays the same

  return <ChildComponent onClick={handleClick} />;
}
```

### useReducer

Manage complex state logic:

```javascript
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
    </div>
  );
}
```

## Custom Hooks

Create reusable stateful logic:

```javascript
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(url);
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// Usage
function UserList() {
  const { data, loading, error } = useFetch('/api/users');

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <ul>
      {data.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```

## Best Practices

### 1. Rules of Hooks

- Only call hooks at the top level
- Only call hooks from React functions
- Use ESLint plugin to enforce rules

### 2. Dependency Arrays

Always include all dependencies in useEffect and useCallback:

```javascript
// ❌ Bad - missing dependency
useEffect(() => {
  console.log(userId);
}, []);

// ✅ Good - includes all dependencies
useEffect(() => {
  console.log(userId);
}, [userId]);
```

### 3. Cleanup Functions

Always cleanup side effects:

```javascript
useEffect(() => {
  const subscription = api.subscribe(userId);
  
  return () => {
    subscription.unsubscribe();
  };
}, [userId]);
```

### 4. Avoid Unnecessary Re-renders

Use React.memo, useMemo, and useCallback strategically:

```javascript
import { memo } from 'react';

const ExpensiveChild = memo(({ data, onClick }) => {
  return <div onClick={onClick}>{data}</div>;
});
```

## Common Patterns

### Form Handling

```javascript
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });
  };

  const reset = () => setValues(initialValues);

  return { values, handleChange, reset };
}
```

### Local Storage Sync

```javascript
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
```

## Conclusion

React Hooks provide a powerful and flexible way to build React applications. By mastering these patterns, you'll write cleaner, more maintainable code that's easier to test and reason about.

For more details, visit the [official React Hooks documentation](https://react.dev/reference/react).
