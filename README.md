# Airside

Airside is an airport management app. The public Flight Board shows arrivals
and departures for a selected airport. The Admin Dashboard lets users manage
flights, airlines, aircraft, airports, gates, and cities.

[Open Airside](https://d1m71d0t9npvdo.cloudfront.net/) ·
[Spring Boot API repository](https://github.com/meganhickey/airport-management-api)

## Run locally

Start Docker Desktop and run this from the frontend repository:

```sh
docker compose up --build
```

Open [localhost:8088](http://localhost:8088). Docker Compose starts the React
frontend, Spring Boot API, and MySQL together. The local database starts empty,
so use Admin to add test data on your first run.

Run `docker compose down` to stop the app. Your data is saved between runs.

## Deployment

The React build is hosted on Amazon S3 and served through CloudFront.
The Spring Boot API and MySQL run on EC2.

## Manual testing

See the [manual user story tests](docs/manual-user-story-tests.md) for test
steps, expected results, and recorded outcomes.
