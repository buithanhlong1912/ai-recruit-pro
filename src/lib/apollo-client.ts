import { ApolloClient, InMemoryCache, createHttpLink, from } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';

/**
 * Apollo Client Configuration
 *
 * This file configures the Apollo Client for GraphQL operations.
 * It handles authentication, error handling, and caching.
 *
 * During gradual migration:
 * - GraphQL queries go to: /graphql
 * - REST API calls still work: /api/*
 */

// HTTP link to GraphQL endpoint
const httpLink = createHttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:3000/graphql',
  credentials: 'include', // Send cookies
});

// Auth link - adds JWT token to each request
// This automatically adds the Authorization header to all requests
const authLink = setContext((_, { headers }) => {
  // Get token from localStorage
  const token = localStorage.getItem('accessToken');

  // Return headers with authorization
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});

// Error handling link
// This catches and logs GraphQL and network errors
const errorLink = onError(({ graphQLErrors, networkError, operation }) => {
  // GraphQL errors
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path, extensions }) => {
      console.error(
        `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`,
      );

      // Handle authentication errors
      if (extensions?.code === 'UNAUTHENTICATED' || extensions?.code === 'FORBIDDEN') {
        // Clear token and redirect to login
        localStorage.removeItem('accessToken');
        // Only redirect if not already on login page
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    });
  }

  // Network errors (e.g., server is down, CORS issues)
  if (networkError) {
    console.error(`[Network error]: ${networkError}`);

    // Handle specific network errors
    if ('statusCode' in networkError && networkError.statusCode === 401) {
      // Unauthorized - clear token
      localStorage.removeItem('accessToken');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
  }
});

// Apollo Client instance
export const apolloClient = new ApolloClient({
  // Compose links: auth -> error -> http
  // This order matters: auth adds token, error handles errors, http sends request
  link: from([authLink, errorLink, httpLink]),

  // Cache configuration
  cache: new InMemoryCache({
    // Type policies for custom cache behavior
    typePolicies: {
      Query: {
        fields: {
          // Custom merge behavior for lists
          // This prevents duplicates when refetching
          jobs: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          applications: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),

  // Default options for all operations
  defaultOptions: {
    // Watch queries (queries that subscribe to updates)
    watchQuery: {
      fetchPolicy: 'cache-and-network', // Use cache, but still fetch from network
      errorPolicy: 'all', // Return both data and errors
      notifyOnNetworkStatusChange: true, // Update loading state on refetch
    },

    // Regular queries (one-time queries)
    query: {
      fetchPolicy: 'network-only', // Always fetch from network
      errorPolicy: 'all',
    },

    // Mutations (data modifications)
    mutate: {
      errorPolicy: 'all', // Return both data and errors
    },
  },

  // Enable devtools in development
  connectToDevTools: import.meta.env.DEV,
});

/**
 * Helper function to reset the Apollo Client cache
 * Call this after login/logout to clear cached data
 */
export const resetApolloCache = () => {
  return apolloClient.resetStore();
};

/**
 * Helper function to refetch all active queries
 * Call this after mutations to update UI
 */
export const refetchAllQueries = () => {
  return apolloClient.refetchQueries({ includeStandby: true });
};
