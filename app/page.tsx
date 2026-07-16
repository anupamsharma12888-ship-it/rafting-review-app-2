"use client";

import { useState, useEffect, useRef } from "react";
import { FaStar, FaRegStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const business = {
  name: "River Rafting",
  placeId: "ChIJfeXAHzsXCTkRDx8a51ogkNU",
};

// High-quality, 70-100 word fallback reviews in case your API key is not configured or fails.
const fallbackSuggestions: Record<number, string[]> = {
  1: [
    "I was incredibly disappointed with our river rafting trip. The entire experience felt disorganized and unsafe from start to finish. Our guide seemed completely disinterested in our safety or enjoyment, and the equipment looked outdated. I expected professional service but left feeling anxious and regretful about spending my money here. Definitely room for major improvements in staff training and customer care.",
    "Unfortunately, our experience did not meet expectations at all. The trip was delayed by over an hour with zero communication from the staff. When we finally hit the water, the guide was rude and didn't provide proper instructions. It ruined what was supposed to be a fun family adventure. I highly recommend looking elsewhere if you want a professional and pleasant rafting experience.",
    "This was a highly frustrating and underwhelming trip. The logistics were a complete mess, and we spent more time waiting around in the heat than actually rafting on the river. The staff lacked basic customer service skills and acted like hosting us was a chore. I expected a thrilling, well-run day out but got a stressful and exhausting ordeal instead.",
    "Our rafting trip was a major letdown. The gear was poorly maintained, and the safety briefing was incredibly rushed, which made our group feel very unsafe on the water. For the price we paid, the level of service was unacceptable. There is a desperate need for better management and a strong focus on basic safety protocols.",
    "I cannot recommend this rafting service based on our recent visit. The overall organization was lacking, and the staff's attitude was highly unprofessional. We felt ignored and undervalued as paying customers. The equipment was dirty, and the overall experience felt like a cash grab rather than an adventure. Save your money and book with a different company."
  ],
  2: [
    "The rafting itself was somewhat okay, but the overall trip left a lot to be desired. The river was beautiful, but the pacing of the tour was off, and we felt rushed through the best parts. The staff was polite enough, but they didn't do much to make the experience memorable or exciting. It was an average, slightly disappointing trip that could have been much better with more enthusiastic guides.",
    "A very mediocre experience overall. While the water sections were decent, the organization beforehand was quite chaotic. We waited a long time to get our helmets and life jackets, and the safety brief was hard to hear. It wasn't a terrible day, but for the price they charge, I definitely expected a much smoother and more engaging adventure.",
    "The scenery was nice, but the trip lacked the excitement we were hoping for. Our guide was quiet and didn't share much about the river or engage with our group. It felt like they were just going through the motions to get the day over with. Not a bad trip, but there are definitely better options available in the area.",
    "Our white water rafting excursion was just average. The physical equipment was fine, but the customer service was lacking. Nobody seemed excited to welcome us, and the overall energy of the place was very low. It is a decent option if you have no other choices, but otherwise, I'd suggest shopping around for a friendlier crew.",
    "An okay experience, but it failed to live up to the hype. The rafting portion was fine, but the logistical side—getting to the river launch and back—was messy and took far too long. The guides were polite but seemed stretched thin and tired. With a bit more coordination and better staffing, this could easily be a much better excursion."
  ],
  3: [
    "Overall, it was a decent and satisfactory rafting experience. The river itself was absolutely beautiful, and we had some fun moments on the rapids. The staff was friendly and made sure we were safe, though the trip felt a bit commercialized and hurried. It’s a solid, middle-of-the-road adventure that is worth trying at least once if you are in the area.",
    "We had a nice trip on the water, and the guides were incredibly welcoming and helpful throughout. The equipment was in good condition, and safety was clearly a priority for them. However, the tour felt a little too short for the price, and we would have loved more actual time paddling on the river. Still, a pleasant day out.",
    "Our river adventure was a good experience with friendly staff. The rapids were moderate and perfect for beginners or families looking for a mild adventure. It wasn't mind-blowing, but it was well-run and safe. Some minor improvements in booking communication would make this a seamless five-star experience, but we still enjoyed our afternoon.",
    "A solid three-star experience. The rafting was fun, the scenery was lovely, and the crew kept us safe. It lacked a bit of the 'wow' factor or extra storytelling from the guides that makes a trip special, but it delivered exactly what was advertised. A reliable option for a casual and fun day out on the water.",
    "A nice, steady trip with plenty of room for minor improvements. The guides were skilled and knew the river well, but the overall check-in process at the base was a bit slow and crowded. Once we were on the river, everything went smoothly and we had a fun time. A good, safe adventure for families."
  ],
  4: [
    "We had a great rafting experience with highly professional and energetic guides! The entire trip was well-organized from the moment we arrived at the base. Our guide was knowledgeable, shared great stories, and made sure we felt safe while still having an absolute blast on the rapids. I would definitely recommend this to anyone looking for a fun adventure!",
    "This was a fantastic day out on the water with an excellent crew. The rapids were exciting, and the gear provided was top-notch and clean. The guides did an amazing job keeping everyone motivated and smiling throughout the journey. It was a wonderful outdoor adventure that our family will remember for a long time. Highly recommended!",
    "Really enjoyed this rafting adventure! The booking process was super simple, and the staff was incredibly accommodating. On the river, our guide navigated the rapids expertly and gave us just the right balance of adrenaline and safety. It was a beautiful, action-packed day. We will definitely consider coming back next season!",
    "An awesome experience from start to finish! The team here runs a very tight ship—everything from check-in to gear fitting was fast and professional. The rafting itself was thrilling, and the guides kept the energy levels super high. If you are looking for a reliable, fun, and exciting river trip, this is the place to book.",
    "We had a wonderful time rafting down the river today. The scenery was breathtaking, and the rapids were incredibly fun. Our guide was fantastic—friendly, skilled, and very attentive to everyone in our raft. It was a highly enjoyable, stress-free outdoor experience that I would happily recommend to friends and family."
  ],
  5: [
    "Absolutely amazing experience from start to finish! This was easily one of the best rafting trips I have ever had. The guides were incredibly professional, wildly funny, and made the entire adventure unforgettable. The rapids were thrilling, the safety was top-tier, and the views were spectacular. Everything was flawless, and I cannot wait to come back again next summer!",
    "An unforgettable adventure with fantastic, world-class guides! Every single aspect of this trip was perfect—from the warm welcome at check-in to the thrilling action on the white water. The team's passion for what they do shines through in every interaction. If you are looking for the ultimate rafting experience, do not hesitate to book this immediately!",
    "This rafting trip exceeded all of our expectations! The river was gorgeous, the rapids were high-energy, and our guide was an absolute rockstar who kept us safe while maximizing the fun. The entire facility is clean, organized, and welcoming. This is hands-down a must-do activity, and we are already planning our next trip back!",
    "Everything about this experience was absolutely perfect. The staff goes above and beyond to ensure you have a safe, thrilling, and memorable day. The equipment was brand new, the guides were highly skilled, and the river scenery was gorgeous. It was worth every single penny. Ten out of ten, we will definitely be returning!",
    "An absolute highlight of our vacation! The energy of the guides was infectious, and they made everyone feel like pro rafters instantly. The rapids provided the perfect amount of excitement, and the entire organization was seamless. If I could give them ten stars, I would. Thank you for an incredible day on the water!"
  ]
};

export default function Home() {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
  
  const carouselRef = useRef<HTMLDivElement>(null);

  // Trigger API or Fallback when rating changes
  useEffect(() => {
    if (rating > 0) {
      fetchAISuggestions(rating);
    } else {
      setSuggestions([]);
    }
    setReview("");
    setSelectedCardIndex(null);
    setShowMessage(false);
  }, [rating]);

  // Fetch from Google Gemini API (Optimized for maximum perceived speed)
  async function fetchAISuggestions(selectedRating: number) {
    setLoading(true);
    
    // STEP 1: Instantly load fallback suggestions so the user gets immediate content
    const offlineFallbacks = fallbackSuggestions[selectedRating];
    setSuggestions(offlineFallbacks); 
    
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
      console.warn("Gemini API key missing. Staying on fallback reviews.");
      setLoading(false);
      return;
    }

    try {
      // STEP 2: Make the API call in the background
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    // Stripped down prompt with zero extra fluff to minimize processing lag
                    text: `For a business named "${business.name}" with a rating of ${selectedRating}/5 stars, generate exactly 5 distinct, natural client reviews. 
                    Keep each review between 20 to 30 words. Each must be fully unique.`
                  }
                ]
              }
            ],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 1.0, 
              // Stripped description fields to make parsing lightning fast
              responseSchema: {
                type: "OBJECT",
                properties: {
                  r1: { type: "STRING" },
                  r2: { type: "STRING" },
                  r3: { type: "STRING" },
                  r4: { type: "STRING" },
                  r5: { type: "STRING" }
                },
                required: ["r1", "r2", "r3", "r4", "r5"]
              }
            }
          })
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini API failed with status ${response.status}`);
      }

      const data = await response.json();
      let contentText = data.candidates[0].content.parts[0].text.trim();

      if (contentText.startsWith("```")) {
        contentText = contentText.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
      }

      const parsedData = JSON.parse(contentText);

      // STEP 3: Smoothly transition and overwrite the local offline fallbacks with fresh AI-generated reviews
      if (parsedData && parsedData.r1) {
        const freshReviewsArray = [
          parsedData.r1,
          parsedData.r2,
          parsedData.r3,
          parsedData.r4,
          parsedData.r5,
        ];
        setSuggestions(freshReviewsArray);
      }
    } catch (error) {
      console.warn("Gemini Error, kept local pre-written reviews:", error);
    } finally {
      setLoading(false);
    }
  }

  // Handle Carousel Scrolling
  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollAmount = direction === "left" ? -clientWidth * 0.8 : clientWidth * 0.8;
      carouselRef.current.scrollTo({
        left: scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleSelectSuggestion = (text: string, index: number) => {
    setReview(text);
    setSelectedCardIndex(index);
  };

 async function continueToGoogle() {
    if (!review) {
      alert("Please choose a review suggestion first.");
      return;
    }

    // 1. Copy the active review text to the clipboard
    await navigator.clipboard.writeText(review);
    setShowMessage(true);

    // 2. Force Google to load the exact star rating selected in your UI
    // By adding ,${rating} or &rating=${rating}, we override Google's server drafts
    const cleanReviewURL = `https://search.google.com/local/writereview?placeid=${business.placeId},${rating}`;

    setTimeout(() => {
      window.open(cleanReviewURL, "_blank");
    }, 1500);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-sky-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-sky-950 flex items-center justify-center gap-2">
          🌊 {business.name}
        </h1>

        <p className="text-center text-gray-500 mt-2 font-medium">
          Thank you for choosing us for your adventure!
        </p>

        <div className="my-6 border-b border-gray-100" />

        <h2 className="text-xl md:text-2xl font-bold text-center text-gray-800">
          How was your experience?
        </h2>

        <p className="text-center text-gray-400 text-sm mt-1">
          Tap a star to rate your adventure
        </p>

        {/* Dynamic Star Rating Selector */}
        <div className="flex justify-center gap-3 mt-5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className="text-4xl sm:text-5xl md:text-6xl transition-all duration-300 hover:scale-125 focus:outline-none"
            >
              {star <= rating ? (
                <FaStar className="text-yellow-400 drop-shadow" />
              ) : (
                <FaRegStar className="text-gray-300" />
              )}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center mt-10 space-y-3 animate-pulse">
            <div className="w-10 h-10 border-4 border-sky-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-semibold text-sky-700">
              AI is writing deep-dive reviews for you...
            </p>
          </div>
        )}

        {!loading && rating > 0 && suggestions.length > 0 && (
          <div className="animate-fadeIn">
            <h3 className="text-lg font-bold mt-8 mb-4 text-sky-950 flex justify-between items-center">
              <span>Swipe & Select an AI Draft:</span>
              <span className="text-xs text-gray-400 font-normal">
                {selectedCardIndex !== null ? `${selectedCardIndex + 1} of 5 selected` : "Choose one"}
              </span>
            </h3>

            {/* Custom Interactive Swipeable Carousel */}
            <div className="relative group">
              {/* Left Arrow */}
              <button
                onClick={() => scroll("left")}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/95 p-2 rounded-full shadow-lg border border-gray-100 text-sky-900 hover:bg-sky-50 transition"
              >
                <FaChevronLeft size={16} />
              </button>

              <div
                ref={carouselRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none py-2 px-1"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {suggestions.map((text, index) => {
                  const isSelected = selectedCardIndex === index;
                  const wordCount = text.split(/\s+/).filter(Boolean).length;

                  return (
                    <div
                      key={index}
                      onClick={() => handleSelectSuggestion(text, index)}
                      className={`flex-none w-[85%] sm:w-[75%] snap-center rounded-2xl border-2 p-5 text-left cursor-pointer transition-all duration-300 flex flex-col justify-between min-h-[200px] ${
                        isSelected
                          ? "border-sky-600 bg-sky-50/50 shadow-md ring-2 ring-sky-600/20"
                          : "border-gray-200 bg-white hover:border-sky-300 hover:shadow"
                      }`}
                    >
                      <p className="text-sm text-gray-700 leading-relaxed italic">
                        "{text}"
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          isSelected ? "bg-sky-600 text-white" : "bg-gray-100 text-gray-500"
                        }`}>
                          {isSelected ? "✓ Selected" : "Tap to Select"}
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">
                          {wordCount} words
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Arrow */}
              <button
                onClick={() => scroll("right")}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/95 p-2 rounded-full shadow-lg border border-gray-100 text-sky-900 hover:bg-sky-50 transition"
              >
                <FaChevronRight size={16} />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-1.5 mt-4">
              {suggestions.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    selectedCardIndex === idx ? "w-6 bg-sky-600" : "w-1.5 bg-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Editable Text Area */}
            <h3 className="text-lg font-bold mt-8 text-sky-950">
              Personalize Your Review
            </h3>
            <p className="text-xs text-gray-400 mb-3">
              Add details, names, or specific things you loved to make it your own.
            </p>

            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              maxLength={1500}
              placeholder="Select a suggestion above, or write your own review here..."
              className="w-full h-36 rounded-2xl border-2 border-gray-200 p-4 text-gray-700 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition resize-none text-sm leading-relaxed"
            />

            <div className="text-right text-xs text-gray-400 mt-1 font-medium">
              {review.length} / 1500 characters
            </div>

            {/* Continue CTA Button */}
            <button
              onClick={continueToGoogle}
              className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-emerald-600/20 active:scale-[0.98]"
            >
              🚀 Copy & Continue to Google Reviews
            </button>

            {showMessage && (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 animate-fadeIn">
                <h4 className="font-bold text-emerald-800 flex items-center gap-1.5">
                  ✨ Review Copied to Clipboard!
                </h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  We are opening Google Reviews for you now. When the browser window loads, simply **tap and hold** or **right-click** inside the review box and select **Paste**!
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}