// Using is.gd API (free, reliable, no API key needed)
const API_URL = "https://is.gd/create.php";

export const shortenUrl = async (longUrl) => {
  try {
    // Validate URL format
    if (!isValidUrl(longUrl)) {
      throw new Error("Please enter a valid URL");
    }

    // is.gd API parameters
    const params = new URLSearchParams({
      format: "json",
      url: longUrl,
    });

    const response = await fetch(`${API_URL}?${params.toString()}`);

    if (!response.ok) {
      throw new Error("Failed to shorten URL");
    }

    const data = await response.json();

    // Check if there's an error in the response
    if (data.errorcode) {
      throw new Error(data.errormessage || "Failed to shorten URL");
    }

    return data.shorturl;
  } catch (error) {
    throw error;
  }
};

// URL validation helper
const isValidUrl = (string) => {
  try {
    const url = new URL(string);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (err) {
    return false;
  }
};
