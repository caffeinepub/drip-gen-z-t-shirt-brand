import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    name : Text;
    category : Text;
    price : Nat;
    originalPrice : Nat;
    sizes : [Text];
    badge : Text;
    rating : Nat;
    reviewCount : Nat;
    description : Text;
    tags : [Text];
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      product1.name.compare(product2.name);
    };
  };

  let productList : [Product] = [
    {
      name = "Classic T-Shirt";
      category = "Apparel";
      price = 250;
      originalPrice = 350;
      sizes = ["S", "M", "L", "XL"];
      badge = "Best Seller";
      rating = 5;
      reviewCount = 1200;
      description = "Timeless classic, essential for every wardrobe.";
      tags = ["catalog", "classic", "shirt"];
    },
    {
      name = "Running Shoes";
      category = "Footwear";
      price = 4800;
      originalPrice = 5400;
      sizes = ["8", "9", "10", "11"];
      badge = "New Arrival";
      rating = 4;
      reviewCount = 3200;
      description = "Performance-oriented design for all athletes.";
      tags = ["catalog", "shoes", "running"];
    },
    {
      name = "Leather Wallet";
      category = "Accessories";
      price = 2000;
      originalPrice = 3500;
      sizes = [];
      badge = "Gift Item";
      rating = 5;
      reviewCount = 800;
      description = "Handcrafted from genuine leather, perfect for daily use.";
      tags = ["accessory", "gift", "wallet"];
    },
    {
      name = "Summer Dress";
      category = "Apparel";
      price = 3500;
      originalPrice = 4000;
      sizes = ["S", "M"];
      badge = "Trending";
      rating = 4;
      reviewCount = 4000;
      description = "Flowy and breathable for warm weather.";
      tags = ["catalog", "summer", "dress"];
    },
    {
      name = "Smart Watch";
      category = "Electronics";
      price = 10000;
      originalPrice = 12000;
      sizes = [];
      badge = "Best Seller";
      rating = 5;
      reviewCount = 500;
      description = "Latest technology, perfect companion for all gadgets.";
      tags = ["electronics", "smart", "watch"];
    },
    {
      name = "Cotton Socks (Pack of 3)";
      category = "Apparel";
      price = 600;
      originalPrice = 850;
      sizes = ["Free-size"];
      badge = "Discount";
      rating = 3;
      reviewCount = 1700;
      description = "Comfortable and durable for daily wear.";
      tags = ["socks", "catalog", "cotton"];
    },
    {
      name = "Travel Backpack";
      category = "Bags";
      price = 4200;
      originalPrice = 5000;
      sizes = [];
      badge = "Gift Item";
      rating = 2;
      reviewCount = 2700;
      description = "Spacious compartments for all travel needs.";
      tags = ["bag", "travel", "catalog"];
    },
    {
      name = "Ceramic Mug";
      category = "Home & Kitchen";
      price = 300;
      originalPrice = 550;
      sizes = [];
      badge = "New Arrival";
      rating = 5;
      reviewCount = 800;
      description = "Charming design for your daily coffee ritual.";
      tags = ["home", "kitchen", "catalog"];
    },
    {
      name = "Bluetooth Earphones";
      category = "Electronics";
      price = 3500;
      originalPrice = 4300;
      sizes = [];
      badge = "Trending";
      rating = 4;
      reviewCount = 7600;
      description = "High-quality sound and wireless convenience.";
      tags = ["electronics", "bluetooth", "earphones"];
    },
    {
      name = "Yoga Mat";
      category = "Sports";
      price = 900;
      originalPrice = 1500;
      sizes = [];
      badge = "Discount";
      rating = 3;
      reviewCount = 2560;
      description = "Non-slip, padded mat for daily yoga practice.";
      tags = ["catalog", "yoga", "sports"];
    },
  ];

  let products = Map.fromIter<Nat, Product>(productList.enumerate());

  type Cart = [Nat]; // Array of productIds

  let carts = Map.empty<Principal, Cart>();
  let newsletterSubscribers = Map.empty<Text, ()>();

  func getCartInternal(user : Principal) : Cart {
    switch (carts.get(user)) {
      case (null) { [] };
      case (?cart) { cart };
    };
  };

  func arrayContains(array : [Nat], element : Nat) : Bool {
    array.any(func(x) { x == element });
  };

  // Cart Operations
  public shared ({ caller }) func addToCart(user : Principal, productId : Nat) : async () {
    ignore caller;
    let cart = getCartInternal(user);

    if (productId >= productList.size()) {
      Runtime.trap("Product does not exist.");
    };

    if (arrayContains(cart, productId)) { Runtime.trap("Product already in cart.") };
    let updatedCart = cart.concat([productId]);
    carts.add(user, updatedCart);
  };

  public shared ({ caller }) func removeFromCart(user : Principal, productId : Nat) : async () {
    ignore caller;
    let cart = getCartInternal(user);
    let filteredCart = cart.filter(func(id) { id != productId });

    if (filteredCart.size() == cart.size()) { Runtime.trap("Product not in cart.") };
    carts.add(user, filteredCart);

    if (filteredCart.isEmpty()) {
      carts.remove(user);
    };
  };

  public query ({ caller }) func getCart(user : Principal) : async Cart {
    getCartInternal(user);
  };

  public shared ({ caller }) func clearCart(user : Principal) : async () {
    ignore caller;
    carts.remove(user);
  };

  // Newsletter
  public shared ({ caller }) func subscribe(email : Text) : async () {
    ignore caller;
    if (newsletterSubscribers.containsKey(email)) { Runtime.trap("Email already subscribed.") };
    newsletterSubscribers.add(email, ());
  };

  // Product Queries

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(product) { product.category == category });
  };

  public query ({ caller }) func getProductsByBadge(badge : Text) : async [Product] {
    products.values().toArray().filter(func(product) { product.badge == badge });
  };

  public query ({ caller }) func searchProductsByName(searchTerm : Text) : async [Product] {
    products.values().toArray().filter(func(product) { product.name.contains(#text searchTerm) });
  };
};
