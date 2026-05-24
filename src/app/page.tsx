"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Calendar, Leaf } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Berry World"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Fresh Berries & Authentic Flavors"
      description="Experience the magic of Berry World. Pick your own sun-ripened strawberries by day and savor the vibrant, aromatic tastes of traditional Thai cuisine by night."
      buttons={[
        {
          text: "Visit the Farm",
          href: "#contact",
        },
        {
          text: "Browse Menu",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/composition-fresh-vegetables-blurred-vegetable-garden-background_169016-39504.jpg"
      imageAlt="Strawberry farm and Thai restaurant"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",
          alt: "Satisfied customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beauty-style-fashion-femininity-concept-positive-beautiful-young-european-woman-blue-shirt-looking-camera-with-broad-happy-smile-being-good-mood-kitchen-interior-background_343059-2087.jpg",
          alt: "Happy guest",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",
          alt: "Diner",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-blonde-woman-black-jacket_176474-101946.jpg",
          alt: "Guest",
        },
        {
          src: "http://img.b2bpic.net/free-photo/business-woman-smiling-with-top-hat-thumbs-up_1187-1549.jpg",
          alt: "Visitor",
        },
      ]}
      avatarText="Join 10,000+ happy visitors"
      marqueeItems={[
        {
          type: "text",
          text: "Certified Organic",
        },
        {
          type: "text-icon",
          text: "Farm-to-Table",
          icon: Leaf,
        },
        {
          type: "text",
          text: "Authentic Thai",
        },
        {
          type: "text-icon",
          text: "Seasonal Harvest",
          icon: Calendar,
        },
        {
          type: "text",
          text: "Family Friendly",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="A Fusion of Fresh & Spice"
      description={[
        "Berry World started as a simple passion for the earth, growing the sweetest strawberries in the valley. We've evolved into a culinary retreat where the freshness of the field meets the bold heritage of Thailand.",
        "Join us for a unique experience that nourishes both body and soul with ingredients grown just feet away from your plate.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      features={[
        {
          title: "PYO Strawberries",
          description: "Hand-pick fresh, organic strawberries straight from our lush fields.",
          imageSrc: "http://img.b2bpic.net/free-photo/many-strawberries-together_1220-298.jpg",
          imageAlt: "Strawberries",
        },
        {
          title: "Thai Culinary Arts",
          description: "Authentic recipes crafted with love, bringing the spice and zest of Thailand to you.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-eating-spicy-northern-thai-style-noodle-set-thai-food-concept_1150-9012.jpg",
          imageAlt: "Thai food",
        },
        {
          title: "Farm Dining Experience",
          description: "Relax in our peaceful farm setting while enjoying a refreshing dining experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/terrace-ready-customers_1137-93.jpg",
          imageAlt: "Farm seating",
        },
      ]}
      title="What We Offer"
      description="From hand-picked delights to authentic Thai culinary mastery."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Farm",
          name: "Organic Strawberries",
          price: "$8/lb",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-fresh-strawberries-small-brown-wooden-box_140725-151134.jpg",
        },
        {
          id: "p2",
          brand: "Thai",
          name: "Tom Yum Goong",
          price: "$15",
          rating: 5,
          reviewCount: "89",
          imageSrc: "http://img.b2bpic.net/free-photo/pork-green-curry-black-plate-with-spices-black-cement-background_1150-35208.jpg",
        },
        {
          id: "p3",
          brand: "Thai",
          name: "Classic Pad Thai",
          price: "$14",
          rating: 4,
          reviewCount: "210",
          imageSrc: "http://img.b2bpic.net/free-photo/rice-noodles-chicken-green-curry-coconut-milk-thai-food_1150-25330.jpg",
        },
        {
          id: "p4",
          brand: "Drinks",
          name: "Thai Iced Tea",
          price: "$5",
          rating: 5,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/lemonade-ingredients-glass-jar-wooden-yard-table-side-view_176474-5970.jpg",
        },
        {
          id: "p5",
          brand: "Thai",
          name: "Green Curry",
          price: "$16",
          rating: 4,
          reviewCount: "72",
          imageSrc: "http://img.b2bpic.net/free-photo/green-curry-bowl-with-lime-red-onion-lemon-grass-garlic-kaffir-lime-leaves_1150-21355.jpg",
        },
        {
          id: "p6",
          brand: "Desserts",
          name: "Mango Sticky Rice",
          price: "$9",
          rating: 5,
          reviewCount: "64",
          imageSrc: "http://img.b2bpic.net/free-photo/thai-dessert-called-bualoy-balls-dippers-with-hot-coconut-milk-pandan-leaves-increase-deliciousness_1150-23513.jpg",
        },
      ]}
      title="Our Harvest & Menu"
      description="Explore our fresh market selections and delicious Thai specials."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="scale-rotate"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          handle: "@sarah_picks",
          testimonial: "The strawberries are incredible! So sweet and fresh.",
          imageSrc: "http://img.b2bpic.net/free-photo/teen-age-youth-style-self-expression-concept-portrait-positive-happy-teenage-girl-with-bob-pinkish-hairstyle-facial-piercing-relaxing-indoors_343059-3781.jpg",
        },
        {
          id: "2",
          name: "Mark D.",
          handle: "@mark_eats",
          testimonial: "Authentic Pad Thai in the middle of a strawberry farm? Unbeatable experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/lovely-family-farm_23-2148579708.jpg",
        },
        {
          id: "3",
          name: "Emily Chen",
          handle: "@emily_visits",
          testimonial: "My kids love the PYO sessions. We go every single year.",
          imageSrc: "http://img.b2bpic.net/free-photo/two-men-discussing-content-laptop-cafe_1170-511.jpg",
        },
        {
          id: "4",
          name: "David W.",
          handle: "@david_dines",
          testimonial: "The green curry is the best I have had outside of Bangkok.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-friends-having-fun-while-talking-waiter-cafe_637285-12509.jpg",
        },
        {
          id: "5",
          name: "Julia P.",
          handle: "@julia_picks",
          testimonial: "Beautiful setting, kind staff, and amazing food. Perfect weekend spot.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-satisfied-customer-making-ok-gesture_74855-3646.jpg",
        },
      ]}
      title="What Our Visitors Say"
      description="Heartfelt experiences from our community."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="A Decade of Growth"
      tag="Our Impact"
      metrics={[
        {
          id: "m1",
          value: "10k+",
          description: "Happy Visitors",
        },
        {
          id: "m2",
          value: "5k lbs",
          description: "Strawberries Harvested",
        },
        {
          id: "m3",
          value: "200+",
          description: "Authentic Dishes Served",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Are you open all year?",
          content: "Our strawberry season runs from spring through early summer.",
        },
        {
          id: "f2",
          title: "Do I need a reservation?",
          content: "For PYO, no reservation is needed. For the restaurant, booking is recommended.",
        },
        {
          id: "f3",
          title: "Are pets allowed?",
          content: "Pets are allowed in our outdoor areas.",
        },
      ]}
      title="Questions Answered"
      description="Have questions about our farm or menu?"
      faqsAnimation="blur-reveal"
      imageSrc="http://img.b2bpic.net/free-photo/restaurant-tables_1162-181.jpg"
      imageAlt="Restaurant ambiance"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Plan Your Visit Today"
      description="Get updates on our harvest and book your table at our Thai restaurant. Subscribe for seasonal specials."
      imageSrc="http://img.b2bpic.net/free-photo/restaurant-outdoor-with-table-chair_74190-4262.jpg"
      imageAlt="Outdoor dining area"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Menu",
              href: "#products",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Berry World"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
