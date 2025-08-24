# How to Execute Teraleads Test

## Requirements
To execute Teraleads Test, you only need to have a web server with PHP support installed. PHP will handle all necessary dependencies.

## Execution
Follow these steps to execute the code:

1. Clone this project from the given link: https://github.com/hamza-id/Teraleads
2. Ensure you have a web server with PHP support (Apache or Nginx)
3. Get a Google Places API key from Google Cloud Console
4. Run this code from php server otherwise apple doesn't return success for the place API call from JS
5. Use this command to run the project 
    "php -S localhost:8000"

## Testing
- Enter your Google Places API key enter from the view
- Enter a Place ID or use one of the pre-configured popular places in the view
- Click "Load Reviews" to call google places API and fetch the reviews
- Use the carousel navigation to browse through reviews

