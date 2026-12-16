# Manual User Story Testing

## Testers

- Megan Hickey tested US-01 through US-12.
- Victoria Smith tested US-13 through US-27.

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

## Setup for the remaining tests

Make sure the two test airports exist before adding a flight. Keep the test airline, aircraft, and flight until you finish the public Flight Board scenarios. Then delete the flight, aircraft, and airline in that order.

## Airline Administration

### US-13: View Airlines

As an administrator, I want to see existing airlines so I can manage their records.

- Test: Open Admin → Airlines.
- Expected: The table displays each airline's name and code.
- Actual: Airlines displayed successfully.
- Result: PASS

### US-14: Add an Airline

As an administrator, I want to add an airline so I can assign aircraft to it.

- Test: Choose Add Airline, enter a test airline name and code, and save.
- Expected: The new airline appears in the table.
- Actual: Airline added successfully.
- Result: PASS

### US-15: Edit an Airline

As an administrator, I want to update an airline's name or code.

- Test: Edit the test airline's name, save, and refresh the page.
- Expected: The updated name is still displayed after refreshing.
- Actual: Airline's name updated successfully.
- Result: PASS

### US-16: Delete an Airline

As an administrator, I want to remove an unused airline.

- Test: After completing the Flight Board tests and deleting the test flight and aircraft, delete the test airline and confirm.
- Expected: The airline is removed from the table.
- Actual: Successfully removed airline.
- Result: PASS

## Aircraft Administration

### US-17: View Aircraft

As an administrator, I want to see aircraft and the airlines they belong to.

- Test: Open Admin → Aircraft.
- Expected: The table displays each aircraft's type, airline, and passenger count.
- Actual: Successfully displayed aircraft.
- Result: PASS

### US-18: Add an Aircraft

As an administrator, I want to register an aircraft so it can be assigned to a flight.

- Test: Choose Add Aircraft, enter an aircraft type and passenger count, select the test airline, and save.
- Expected: The aircraft appears with the selected airline and passenger count.
- Actual: Successfully registered aircraft.
- Result: PASS

### US-19: Edit an Aircraft

As an administrator, I want to keep aircraft details accurate.

- Test: Edit the test aircraft's passenger count, save, and refresh the page.
- Expected: The updated passenger count is still displayed after refreshing.
- Actual: Successfully updated passenger count.
- Result: PASS

### US-20: Delete an Aircraft

As an administrator, I want to remove an aircraft that is no longer in use.

- Test: After completing the Flight Board tests and deleting its test flight, delete the test aircraft and confirm.
- Expected: The aircraft is removed from the table.
- Actual: Successfully removed aircraft.
- Result: PASS

## Flight Administration

### US-21: View Flights

As an administrator, I want to see scheduled flights so I can manage them.

- Test: Open Admin → Flights with at least one flight in the database. If the list is empty, add the test flight in US-22 first.
- Expected: The table displays the flight number, origin, destination, and status.
- Actual: Successfully displayed flight.
- Result: PASS

### US-22: Add a Flight

As an administrator, I want to schedule a flight so it appears on the public board.

- Test: Choose Add Flight and enter a test flight number. Select the test airline and its aircraft. Set St. John's (YYT) as the origin and Halifax (YHZ) as the destination. Enter a departure time and a later arrival time, then save.
- Expected: The new flight appears in the Admin table with the correct route.
- Actual: Successfully added flight.
- Result: PASS

### US-23: Edit a Flight

As an administrator, I want to update a flight's status so visitors see the latest information.

- Test: Edit the test flight, change its status to Delayed, save, and refresh the page.
- Expected: The flight still shows Delayed after refreshing.
- Actual: Successfully changed flight status.
- Result: PASS

### US-24: Delete a Flight

As an administrator, I want to remove a test flight when it is no longer needed.

- Test: After testing the public Flight Board, delete the test flight and confirm.
- Expected: The flight disappears from Admin and from the public arrivals and departures lists.
- Actual: Successfully removed flight.
- Result: PASS

### US-25: Reject Invalid Flight Times

As an administrator, I want the form to catch invalid flight times before saving.

- Test: Edit the test flight and set its arrival time earlier than its departure time. Try to save.
- Expected: The form shows an error and the previously saved times are kept.
- Actual: Displayed appropriate error message.
- Result: PASS

## Public Flight Board

### US-26: View Arrivals and Departures

As a visitor, I want to view flights for a selected airport so I can check a flight's status.

- Test: Open Flights, select St. John's (YYT), and choose Departures. Then select Halifax (YHZ) and choose Arrivals.
- Expected: The test flight appears in both views with the correct route and current status.
- Actual: Test flight is displayed correctly in both views.
- Result: PASS

### US-27: View an Empty Flight Board

As a visitor, I want a clear message when the selected airport has no flights in that view.

- Test: On a local database with only the YYT-to-YHZ test flight, check Arrivals for YYT and Departures for YHZ.
- Expected: YYT shows “No arrivals scheduled.” YHZ shows “No departures scheduled.”
- Actual: Appropriate message is displayed.
- Result: PASS

## Test Summary

| Area                | Passed | Failed | Not run |
| ------------------- | -----: | -----: | ------: |
| Cities              |      4 |      0 |       0 |
| Airports            |      4 |      0 |       0 |
| Gates               |      4 |      0 |       0 |
| Airlines            |      4 |      0 |       0 |
| Aircraft            |      4 |      0 |       0 |
| Flights             |      5 |      0 |       0 |
| Public Flight Board |      2 |      0 |       0 |
| **Total**           | **27** |  **0** |   **0** |

All 27 manual tests passed locally.
