# Manual User Story Testing

## Tester
Megan Hickey

## Testing Environment
- React frontend
- Spring Boot REST API
- MySQL database
- Docker
- Google Chrome

## City Administration

### US-01: View Cities
As an administrator, I want to view all cities so that I can manage existing city records.

- Test: Navigate to Admin > Cities.
- Expected: Existing cities are displayed.
- Actual: Cities displayed successfully.
- Result: PASS

### US-02: Add City
As an administrator, I want to add a city so that airports can be associated with it.

- Test: Enter a city name, province and population, then save.
- Expected: The new city appears in the table.
- Actual: City was created successfully.
- Result: PASS

### US-03: Edit City
As an administrator, I want to edit city information to keep records accurate.

- Test: Select Edit, update the city information and save.
- Expected: Updated information appears and persists after refreshing.
- Actual: Changes were saved successfully.
- Result: PASS

### US-04: Delete City
As an administrator, I want to delete unused cities.

- Test: Select Delete on a temporary city and confirm.
- Expected: The city is removed.
- Actual: City was deleted successfully.
- Result: PASS

## Airport Administration

### US-05: View Airports
As an administrator, I want to view airports and their associated cities.

- Test: Navigate to Admin > Airports.
- Expected: Airports and associated cities are displayed.
- Actual: Airport records displayed successfully.
- Result: PASS

### US-06: Add Airport
As an administrator, I want to create an airport and associate it with an existing city.

- Test: Enter an airport name and code, select a city and save.
- Expected: Airport appears with the selected city.
- Actual: Airport was created successfully.
- Result: PASS

### US-07: Edit Airport
As an administrator, I want to update airport information.

- Test: Select Edit, change the airport name and save.
- Expected: Updated information persists after refreshing.
- Actual: Airport changes were saved successfully.
- Result: PASS

### US-08: Delete Airport
As an administrator, I want to remove unused airport records.

- Test: Delete a temporary airport and confirm.
- Expected: Airport is removed from the table.
- Actual: Airport was deleted successfully.
- Result: PASS

## Gate Administration

### US-09: View Gates
As an administrator, I want to view gates and their associated airports.

- Test: Navigate to Admin > Gates.
- Expected: Gates and associated airports are displayed.
- Actual: Gate records displayed successfully.
- Result: PASS

### US-10: Add Gate
As an administrator, I want to create a gate at an existing airport.

- Test: Enter a gate number, select an airport and save.
- Expected: Gate appears with the selected airport.
- Actual: Gate was created successfully.
- Result: PASS

### US-11: Edit Gate
As an administrator, I want to update gate information.

- Test: Change a temporary gate from C5 to C6 and save.
- Expected: Updated gate number persists after refreshing.
- Actual: Gate changes were saved successfully.
- Result: PASS

### US-12: Delete Gate
As an administrator, I want to remove unused gates.

- Test: Delete the temporary gate and confirm.
- Expected: Gate is removed from the table.
- Actual: Gate was deleted successfully.
- Result: PASS

## Test Summary

| Entity | Tests Passed | Tests Failed |
|--------|--------------|--------------|
| City | 4 | 0 |
| Airport | 4 | 0 |
| Gate | 4 | 0 |
| Total | 12 | 0 |

All core CRUD operations were successfully tested locally against the backend API and MySQL database.

Additional validation and deployed integration testing will be completed separately.
