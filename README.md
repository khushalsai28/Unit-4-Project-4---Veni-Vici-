# Web Development Project 4 - Veni Vici

Submitted by: **Khushal Sai Kolagani**

This web app lets users discover random Mars rover photos one at a time. Each image is paired with clickable attributes, and users can add those values to a ban list to filter future discoveries.

Time spent: **9 hours** spent in total

## Required Features

The following required functionality is completed:

- [x] Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data
  - The type of attribute displayed for each image is consistent across API calls
- [x] Only one item from the API response is viewable at a time and at least one image is displayed per API call
  - A single result of an API call is displayed at a time
  - Displayed attributes match the displayed image
  - There is at least one image per API call
- [x] API call response results appear random to the user
  - Clicking the Discover button generates a new result each time
- [x] Clicking on a displayed value for one attribute adds it to a displayed ban list
  - At least one attribute for each API result is clickable
  - Clicking a clickable attribute not on the ban list immediately adds it to the ban list
  - Clicking an attribute in the ban list immediately removes it from the ban list
- [x] Attributes on the ban list prevent further images/API results with that attribute from being displayed
  - The app avoids showing items whose displayed attributes match the ban list values
  - [x] The walkthrough shows that clicking an attribute in the ban list removes it from the list

The following optional features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list
- [x] Users can see a stored history of their previously displayed results from this session
  - A dedicated section displays recent discoveries
  - Each time the Discover button is clicked, the history updates with the newest result

The following additional features are implemented:

- [x] Clear button to reset all current bans
- [x] Responsive layout for desktop and mobile screens

## Video Walkthrough

Here is a walkthrough of the implemented user stories:

<img src='demo.gif' title='Veni Vici walkthrough' width='800' alt='Veni Vici walkthrough' />

GIF created with a local Python script for the demo asset.

## Notes

The main challenge was working with the NASA API response structure and ensuring the ban-list filtering stayed consistent with the displayed image. The app handles this by checking several displayed attributes before selecting a photo.

## License

Copyright 2026 Khushal Sai Kolagani

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
