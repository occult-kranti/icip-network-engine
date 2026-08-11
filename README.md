# ICIP Network Engine

Graph analytics engine for the India Corporate Intelligence Platform.

## Architecture

```
algorithms/     - Network analysis algorithms
models/         - Graph neural network models
api/            - REST API for graph queries
visualization/  - Server-side graph rendering
```

## Features

- **Centrality Analysis** - Identify key players in corporate networks
- **Community Detection** - Find clusters and cliques
- **Path Finding** - Shortest paths between companies/persons
- **Anomaly Detection** - Identify unusual patterns
- **Predictive Models** - Predict mergers, acquisitions, regulatory actions

## Quick Start

```bash
npm install
npm run build
npm start
```

## API Endpoints

```
GET /api/v1/graph/company/:id/network       - Company network
GET /api/v1/graph/person/:id/network        - Person network
GET /api/v1/graph/shortest-path             - Shortest path between nodes
GET /api/v1/graph/centrality                - Centrality metrics
GET /api/v1/graph/communities               - Community detection
POST /api/v1/graph/anomaly-detect           - Anomaly detection
```

## License

MIT
