import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

/**
 * GraphQL Module Configuration
 *
 * This module sets up Apollo Server with NestJS GraphQL integration.
 * It uses the code-first approach where TypeScript decorators generate the schema.
 *
 * IMPORTANT: This runs alongside the existing REST API
 * - REST endpoints: /api/*
 * - GraphQL endpoint: /graphql
 */
@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,

      // Auto-generate schema from TypeScript decorators
      autoSchemaFile: join(process.cwd(), 'backend/src/schema.gql'),

      // Sort schema for better readability
      sortSchema: true,

      // Enable GraphQL Playground in development
      // Playground is a UI for testing GraphQL queries
      playground: true,

      // Enable debug mode in development
      debug: process.env.NODE_ENV === 'development' || true,

      // Pass request to context for authentication
      // This makes the request object available in resolvers
      context: ({ req }) => ({ req }),

      // CORS configuration
      cors: {
        origin: process.env.FRONTEND_URL || 'http://localhost:5173',
        credentials: true,
      },

      // Path for GraphQL endpoint
      path: '/graphql',

      // Configuration for automatic schema generation
      buildSchemaOptions: {
        // Number of fields to require before creating a new type
        // Helps prevent empty types
        numberScalarMode: 'integer',
      },

      // Format errors before sending to client
      formatError: (error) => {
        // Log error for debugging
        if (process.env.NODE_ENV !== 'production') {
          console.error('GraphQL Error:', error);
        }

        // Return user-friendly error
        return {
          message: error.message,
          code: error.extensions?.code || 'INTERNAL_SERVER_ERROR',
          path: error.path,
          locations: error.locations,
        };
      },

      // Validate queries before execution
      validationRules: [],

      // Introspection (enabled in dev for playground)
      introspection: true,
    }),
  ],
  exports: [],
})
export class GraphqlModule {}
