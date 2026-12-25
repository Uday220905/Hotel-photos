/**
 * Hotel Photo Catalogue — Easy Configuration
 * -----------------------------------------
 * Edit ONLY this file to change your hotel name, tagline, room titles,
 * short descriptions, or WhatsApp share message.
 *
 * Paths are relative (no leading "/") so the website works automatically on:
 *   - GitHub Pages (https://<username>.github.io/<repo-name>/)
 *   - Custom domains, Netlify, Cloudflare Pages, Vercel, or local previews
 *
 * To update photographs without touching any code, replace or add files in:
 *   - photos/standard/
 *   - photos/premium/
 *   - photos/family/
 *   - photos/deluxe/
 *   - photos/property/ (optional — if empty, /property displays all room photos grouped by category)
 *
 * Then double-click "Update-Photos.bat" (Windows) to refresh photos/manifest.js.
 */

window.HOTEL_CONFIG = {
  hotelName: "Hotel Hill Top Forest Palace",
  hotelTagline: "Jaiharikhal · Pauri Garhwal, Uttarakhand",
  logoPath: "assets/logo.svg",
  location: "Jaiharikhal, Pauri Garhwal, Uttarakhand",
  welcomeHeading: "Explore Our Rooms & Property",
  welcomeSubtext:
    "Browse real photographs of our Standard, Premium, Family, and Deluxe rooms — tap any photo to view full screen or share directly on WhatsApp.",
  whatsappIntro: "Here are the photographs of",
  footerNote:
    "All photographs shown are actual pictures of our rooms and spaces. Reach out to our front desk team for availability and details.",
  heroCover: "photos/standard/01-exterior-garden-entrance.jpg",
  categories: {
    standard: {
      slug: "standard",
      url: "standard/",
      title: "Standard Room",
      shortLabel: "Standard",
      subtitle: "Comfortable double room with warm interiors and garden-courtyard access.",
      description:
        "A welcoming double room opening onto our landscaped courtyard walkway, featuring a comfortable bed, seating table with chairs, television, vanity desk, and attached bathroom with hot-water geyser.",
      highlights: ["Double Bed", "Garden Courtyard Access", "TV & Seating Table", "Attached Bathroom"],
      cover: "photos/standard/02-bedroom-view.jpg"
    },
    premium: {
      slug: "premium",
      url: "premium/",
      title: "Premium Room",
      shortLabel: "Premium",
      subtitle: "Spacious hill-view room with arched windows and a private balcony.",
      description:
        "Our scenic Premium category opens directly onto a private balcony overlooking misty pine-covered hills. Includes a spacious double bed, arched windows, dining/work table, TV, and attached bathroom with hot-water geyser.",
      highlights: ["Scenic Mountain View", "Private Balcony", "Spacious Double Bed", "Attached Bathroom"],
      cover: "photos/premium/01-mountain-view-bedroom.jpg"
    },
    family: {
      slug: "family",
      url: "family/",
      title: "Family Room",
      shortLabel: "Family",
      subtitle: "Generous multi-bed layout crafted for comfortable family stays.",
      description:
        "A large, bright family suite equipped with two full double beds, a dedicated seating area with table and chairs, dual ceiling fans, wardrobe, TV, vanity mirror, and attached bathroom.",
      highlights: ["Two Double Beds", "Family Seating Area", "Dual Ceiling Fans", "Attached Bathroom"],
      cover: "photos/family/04-spacious-family-suite.jpg"
    },
    deluxe: {
      slug: "deluxe",
      url: "deluxe/",
      title: "Deluxe Room",
      shortLabel: "Deluxe",
      subtitle: "Bright double room featuring a serene bay-window hill-view seating nook.",
      description:
        "A spacious, airy room offering a comfortable double bed, a charming bay-window seating corner overlooking the hills, wooden vanity and wardrobe, TV, and clean warm finishes.",
      highlights: ["Double Bed", "Bay-Window Seating", "Hill Views", "Vanity & Wardrobe"],
      cover: "photos/deluxe/02-bedroom-and-sitting.jpg"
    },
    property: {
      slug: "property",
      url: "property/",
      title: "Property Gallery",
      shortLabel: "Property",
      subtitle: "Complete visual showcase of all actual room categories and views.",
      description:
        "Explore every uploaded photograph from our Standard, Premium, Family, and Deluxe rooms neatly organized by category.",
      highlights: ["Standard Rooms", "Premium Rooms", "Family Rooms", "Deluxe Rooms"],
      cover: "photos/standard/01-exterior-garden-entrance.jpg"
    }
  }
};
