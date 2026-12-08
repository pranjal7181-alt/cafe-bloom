
"use client";

import { useState, useRef, useEffect } from "react";

const menuItems = [
  { name: "Rose Latte", category: "Coffee", price: "₹220", description: "Espresso, steamed milk and delicate rose", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900" },
  { name: "Cappuccino", category: "Coffee", price: "₹180", description: "Rich espresso with silky milk foam", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900" },
  { name: "Caramel Macchiato", category: "Coffee", price: "₹240", description: "Espresso with smooth caramel sweetness", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=900" },
  { name: "Vanilla Latte", category: "Coffee", price: "₹210", description: "A smooth latte with vanilla notes", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900" },
  { name: "Iced Matcha", category: "Drinks", price: "₹230", description: "Fresh matcha with chilled creamy milk", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=900" },
  { name: "Strawberry Cooler", category: "Drinks", price: "₹190", description: "Refreshing strawberry and citrus blend", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=900" },
  { name: "Butter Croissant", category: "Bakery", price: "₹150", description: "Golden, flaky and freshly baked", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900" },
  { name: "Chocolate Muffin", category: "Bakery", price: "₹160", description: "Soft muffin filled with chocolate", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=900" },
  { name: "Cinnamon Roll", category: "Bakery", price: "₹180", description: "Warm cinnamon swirl with sweet glaze", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900" },
  { name: "Strawberry Cake", category: "Desserts", price: "₹250", description: "Light cream cake with fresh strawberries", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900" },
  { name: "Blueberry Cheesecake", category: "Desserts", price: "₹280", description: "Creamy cheesecake with blueberry topping", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900" },
  { name: "Chocolate Brownie", category: "Desserts", price: "₹190", description: "Rich chocolate brownie with a soft centre", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900" },
  { name: "Avocado Toast", category: "Food", price: "₹260", description: "Fresh avocado on toasted sourdough", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900" },
  { name: "Grilled Sandwich", category: "Food", price: "₹220", description: "Golden grilled sandwich with fresh filling", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900" },
  { name: "Classic Pancakes", category: "Food", price: "₹280", description: "Fluffy pancakes with maple syrup", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900" },
];

const categories = ["All", "Coffee", "Drinks", "Bakery", "Desserts", "Food"];

const reviews = [
  { name: "Aarohi Mehta", role: "Coffee lover", initials: "AM", text: "Such a beautiful little café! The coffee is lovely and the atmosphere makes you want to stay all day." },
  { name: "Riya Sharma", role: "Dessert enthusiast", initials: "RS", text: "The desserts are delicious and the interiors are so pretty. Definitely one of my favourite places." },
  { name: "Kabir Patel", role: "Weekend visitor", initials: "KP", text: "A perfect place for a relaxed weekend. Loved the food, the coffee and the peaceful vibe." },
];

const offers = [
  { name: "Morning Bliss", detail: "Coffee + freshly baked croissant", price: "₹299", oldPrice: "₹400", tag: "MORNING SPECIAL", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900" },
  { name: "Sweet Pairing", detail: "Coffee + slice of cake", price: "₹349", oldPrice: "₹480", tag: "CUSTOMER FAVOURITE", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900" },
  { name: "Bloom Breakfast", detail: "Pancakes + your favourite drink", price: "₹399", oldPrice: "₹520", tag: "BREAKFAST COMBO", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900" },
];

export default function Home() {
  const [introOpen, setIntroOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [reservationSubmitted, setReservationSubmitted] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
const [minDate, setMinDate] = useState("");
  const menuRef = useRef(null);
  const reviewsRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
  const today = new Date();

  const formattedDate =
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  setMinDate(formattedDate);
}, []);

  useEffect(() => {
    if (introOpen && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [introOpen]);

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  function scrollMenu(direction) {
    if (menuRef.current) {
      menuRef.current.scrollBy({
        left: direction * 320,
        behavior: "smooth",
      });
    }
  }

  function scrollReviews(direction) {
    setReviewIndex((current) =>
      (current + direction + reviews.length) % reviews.length
    );
  }

  function handleReservation(event) {
    event.preventDefault();
    setReservationSubmitted(true);
  }

  function closeIntro() {
    setIntroOpen(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  }

  return (
    <main>
      {/* INTRODUCTION */}
      {introOpen && (
        <div className="intro-overlay">
          <video
            ref={videoRef}
            className="intro-video"
            autoPlay
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600"
            onEnded={closeIntro}
          >
            <source src="/cafe-intro.mp4" type="video/mp4" />
          </video>

          <div className="intro-content">
            <span className="eyebrow">WELCOME TO</span>
            <h1>Café Bloom</h1>
            <p>A little place to slow down and feel good.</p>
            <button className="primary-button" onClick={closeIntro}>
              Enter Café Bloom ↗
            </button>
            <button className="intro-skip" onClick={closeIntro}>
              Skip intro
            </button>
          </div>
        </div>
      )}

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">Café Bloom<span>.</span></a>

        <nav className="nav-links">
          <a href="#story">Our Story</a>
          <a href="#menu">Menu</a>
          <a href="#reviews">Reviews</a>
          <a href="#reservation">Reservations</a>
          <a href="#visit">Visit Us</a>
        </nav>

        <button
          className="nav-book-button"
          onClick={() => {
            document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Book a Table ↗
        </button>
      </header>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="eyebrow">YOUR EVERYDAY LITTLE ESCAPE</span>
          <h1>Slow mornings.<br />Beautiful moments.</h1>
          <p>
            Freshly brewed coffee, delicious little treats and
            moments worth slowing down for.
          </p>
          <div className="hero-buttons">
            <button className="primary-button" onClick={() => setMenuOpen(true)}>
              Explore our menu ↗
            </button>
            <a href="#story" className="secondary-button">Discover our story</a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400"
            alt="Warm and welcoming café interior"
          />
          <div className="hero-image-label">A PLACE TO PAUSE ♡</div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <span>GOOD COFFEE</span>
        <span>✳</span>
        <span>FRESHLY BAKED</span>
        <span>✳</span>
        <span>HAPPY LITTLE MOMENTS</span>
        <span>✳</span>
        <span>MADE WITH LOVE</span>
      </section>

      {/* STORY */}
      <section className="story-section" id="story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1100"
            alt="Coffee being prepared"
          />
        </div>

        <div className="story-content">
          <span className="eyebrow">A LITTLE ABOUT US</span>
          <h2>More than coffee.<br /><i>A feeling.</i></h2>
          <p>
            Café Bloom was imagined as a little escape from the everyday.
            A place where mornings feel softer, conversations last longer
            and every cup comes with a little warmth.
          </p>
          <p>
            From our freshly brewed coffee to our favourite sweet treats,
            every detail is made to bring a little joy to your day.
          </p>
          <a href="#visit" className="text-link">Come say hello ↗</a>
        </div>
      </section>

      {/* EXPERIENCE GALLERY */}
      <section className="experience-section">
        <div className="section-heading">
          <span className="eyebrow">THE CAFÉ EXPERIENCE</span>
          <h2>Little things. <i>Lovely moments.</i></h2>
          <p>Every corner has a story waiting to be enjoyed.</p>
        </div>

        <div className="experience-gallery">
          <div className="gallery-item gallery-large">
            <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000" alt="Cozy café interior" />
            <span>OUR LITTLE CORNER</span>
          </div>
          <div className="gallery-item">
            <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900" alt="Freshly brewed coffee" />
            <span>BREWED WITH LOVE</span>
          </div>
          <div className="gallery-item">
            <img src="https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900" alt="Fresh bakery treats" />
            <span>FRESH FROM THE OVEN</span>
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="offers-section">
        <div className="offers-heading">
          <div>
            <span className="eyebrow">A LITTLE SOMETHING SPECIAL</span>
            <h2>Made for <i>happy moments.</i></h2>
          </div>
          <p>Lovely combinations to make your café visit even sweeter.</p>
        </div>

        <div className="offers-grid">
          {offers.map((offer) => (
            <article className="offer-card" key={offer.name}>
              <div className="offer-image">
                <img src={offer.image} alt={offer.name} />
                <span className="offer-tag">{offer.tag}</span>
              </div>
              <div className="offer-info">
                <h3>{offer.name}</h3>
                <p>{offer.detail}</p>
                <div className="offer-price">
                  <strong>{offer.price}</strong>
                  <del>{offer.oldPrice}</del>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="offers-note">Sample promotional combinations for the Café Bloom concept.</p>
      </section>

      {/* MENU PREVIEW */}
      <section className="menu-preview" id="menu">
        <div className="menu-heading">
          <div>
            <span className="eyebrow">A TASTE OF BLOOM</span>
            <h2>Something <i>delicious.</i></h2>
            <p>From your morning coffee to your afternoon sweet treat.</p>
          </div>
          <button className="primary-button" onClick={() => setMenuOpen(true)}>
            View full menu ↗
          </button>
        </div>

        <div className="menu-preview-grid">
          {menuItems.slice(0, 3).map((item) => (
            <article className="menu-preview-card" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div>
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <strong>{item.price}</strong>
              </div>
            </article>
          ))}
        </div>

        <button className="menu-text-button" onClick={() => setMenuOpen(true)}>
          Discover everything on our menu ↗
        </button>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="reviews-section" id="reviews">
        <div className="reviews-heading">
          <span className="eyebrow">KIND WORDS</span>
          <h2>Love shared over <i>coffee.</i></h2>
          <p>A little love from our Café Bloom visitors.</p>
        </div>

        <div className="review-controls">
          <button onClick={() => scrollReviews(-1)} aria-label="Previous review">←</button>
          <button onClick={() => scrollReviews(1)} aria-label="Next review">→</button>
        </div>

        <div className="reviews-carousel" ref={reviewsRef}>
          {reviews.map((review, index) => (
            <article
              className="review-card"
              key={review.name}
              style={{
                transform: `translateX(-${reviewIndex * 0}px)`,
              }}
            >
              <div className="review-stars">★★★★★</div>
              <p className="review-text">“{review.text}”</p>
              <div className="review-person">
                <div className="review-avatar">{review.initials}</div>
                <div>
                  <strong>{review.name}</strong>
                  <span>{review.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="reviews-bottom-note">A warm cup and a little happiness, always.</p>
      </section>

      {/* RESERVATION */}
      <section className="reservation-section" id="reservation">
        <div className="reservation-content">
          <span className="eyebrow">A TABLE JUST FOR YOU</span>
          <h2>Let's make it a <i>date.</i></h2>
          <p>
            Good coffee, lovely food and a little time for yourself.
            Reserve your favourite corner at Café Bloom.
          </p>

          {reservationSubmitted ? (
            <div className="reservation-success">
              <span>✳</span>
              <h3>Your request has been received!</h3>
              <p>
                Thank you for choosing Café Bloom.
                We'll be happy to welcome you.
              </p>
              <button
                className="primary-button"
                onClick={() => setReservationSubmitted(false)}
              >
                Make another reservation ↗
              </button>
            </div>
          ) : (
            <form className="reservation-form" onSubmit={handleReservation}>
              <div className="reservation-field">
                <label htmlFor="guest-name">Your name</label>
                <input id="guest-name" type="text" placeholder="Enter your name" required />
              </div>

              <div className="reservation-field">
                <label htmlFor="guest-email">Email address</label>
                <input id="guest-email" type="email" placeholder="you@example.com" required />
              </div>

              <div className="reservation-field">
                <label htmlFor="booking-date">Reservation date</label>
                <input
                  id="booking-date"
                  type="date"
                 min={minDate}
                  required
                />
              </div>

              <div className="reservation-field">
                <label htmlFor="booking-time">Preferred time</label>
                <select id="booking-time" required defaultValue="">
                  <option value="" disabled>Select a time</option>
                  <option>09:00 AM</option>
                  <option>10:00 AM</option>
                  <option>11:00 AM</option>
                  <option>12:00 PM</option>
                  <option>01:00 PM</option>
                  <option>02:00 PM</option>
                  <option>03:00 PM</option>
                  <option>04:00 PM</option>
                  <option>05:00 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>

              <div className="reservation-field full-field">
                <label htmlFor="guest-count">Number of guests</label>
                <select id="guest-count" required defaultValue="">
                  <option value="" disabled>Select guests</option>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6 Guests</option>
                </select>
              </div>

              <button type="submit" className="primary-button reservation-submit">
                Request a table ↗
              </button>
            </form>
          )}
        </div>

        <div className="reservation-image">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000"
            alt="Beautiful cozy café seating"
          />
          <div className="reservation-image-note">
            <span>YOUR LITTLE ESCAPE</span>
            <strong>We'll save you a seat. ♡</strong>
          </div>
        </div>
      </section>

      {/* VISIT US */}
      <section className="visit-section" id="visit">
        <div className="visit-content">
          <span className="eyebrow">WE'D LOVE TO SEE YOU</span>
          <h2>Come find <i>your happy place.</i></h2>
          <p>
            Stop by for a cup of coffee, stay for a little while
            and make yourself at home.
          </p>

          <div className="visit-details">
            <div>
              <span>FIND US</span>
              <p>Your favourite neighbourhood, your favourite café.</p>
            </div>
            <div>
              <span>OPENING HOURS</span>
              <p>Monday – Sunday<br />9:00 AM – 8:00 PM</p>
            </div>
            <div>
              <span>SAY HELLO</span>
              <p>hello@cafebloom.example</p>
            </div>
          </div>

          <a href="#reservation" className="primary-button">Plan your visit ↗</a>
        </div>

        <div className="visit-image">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1100"
            alt="Coffee and café table"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <a href="#home" className="logo">Café Bloom<span>.</span></a>
            <p>A little coffee. A little comfort. A lot of love.</p>
          </div>
          <div className="footer-links">
            <a href="#story">Our Story</a>
            <a href="#menu">Menu</a>
            <a href="#reviews">Reviews</a>
            <a href="#reservation">Reservations</a>
            <a href="#visit">Visit Us</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Café Bloom. All rights reserved.</span>
          <span>Made with love ♡</span>
        </div>
      </footer>

      {/* FULL MENU OVERLAY */}
      {menuOpen && (
        <div className="menu-overlay">
          <div className="menu-overlay-header">
            <div>
              <span className="eyebrow">FRESH FROM OUR KITCHEN</span>
              <h2>Our <i>little menu.</i></h2>
            </div>
            <button className="menu-close" onClick={() => setMenuOpen(false)}>
              ✕
            </button>
          </div>

          <div className="menu-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="menu-carousel-wrapper">
            <button
              className="carousel-arrow"
              onClick={() => scrollMenu(-1)}
              aria-label="Scroll menu left"
            >
              ←
            </button>

            <div className="menu-carousel" ref={menuRef}>
              {filteredItems.map((item) => (
                <article className="food-card" key={item.name}>
                  <div className="food-card-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="food-card-info">
                    <span>{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <strong>{item.price}</strong>
                  </div>
                </article>
              ))}
            </div>

            <button
              className="carousel-arrow"
              onClick={() => scrollMenu(1)}
              aria-label="Scroll menu right"
            >
              →
            </button>
          </div>

          <p className="menu-overlay-note">
            Made fresh, served with love. ♡
          </p>
        </div>
      )}
    </main>
  );
}
