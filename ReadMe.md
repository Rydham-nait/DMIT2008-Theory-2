
# DMIT2008 - Theory 2

## Student Information

- **Name:** Rydhampreet Kaur
- **GitHub Username:** Rydham-nait
- **Course:** DMIT2008 - Front-End Development
- **Assignment:** Theory 2 - Deployment and Testing
- **Version:** 0.2.0

## Live Website

[View Deployed Portfolio](https://rydham-nait.netlify.app)

## Project Description

This project is a personal portfolio website developed using Next.js, React and UnoCSS. The website introduces my background, technical skills and interests in web development.

For this assignment, I updated the project dependencies, customized the portfolio information, created an About API endpoint and implemented a WeatherCard using the OpenWeatherMap API. I also added unit tests and deployed the website using Netlify.

## Project Features

- Customized portfolio introduction and About Me section.
- Updated contact information and social links.
- About API endpoint that returns JSON data.
- WeatherCard displaying current weather in Edmonton.
- Temperature, weather description, feels-like temperature and humidity.
- Responsive portfolio layout.
- Unit testing using Vitest and MSW.
- Deployment using Netlify.

## Technologies Used

- Next.js
- React
- JavaScript
- UnoCSS
- OpenWeatherMap API
- Vitest
- React Testing Library
- Mock Service Worker (MSW)
- GitHub
- Netlify

## API Endpoint

The About API endpoint returns the portfolio's About Me information in JSON format.

[View About API](https://rydham-nait.netlify.app/api/about)

## Running the Project Locally

Install the project dependencies:

```bash
pnpm install
```

Create a `.env.local` file in the project root and add your own OpenWeatherMap API key:

```env
OPENWEATHER_API_KEY=your_api_key
```

Start the development server:

```bash
pnpm dev
```

Open http://localhost:3000 in your browser.

## Testing

Run the unit tests using:

```bash
pnpm test
```

All 8 unit tests passed successfully.

To run tests in watch mode:

```bash
pnpm test:watch
```

To create a production build:

```bash
pnpm build
```

The production build was completed successfully without errors.

## Final Website Screenshot

The screenshot below shows the final portfolio website, including the customized profile and working WeatherCard.

![Final deployed portfolio website](./Screenshot.png)

## Deployment

The project is deployed using Netlify and connected to GitHub for automatic deployments.

- [GitHub Repository](https://github.com/Rydham-nait/DMIT2008-Theory-2)
- [Live Website](https://rydham-nait.netlify.app)
