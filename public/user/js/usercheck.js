// Check authentication before navigating to cart, wishlist, or checkout.
function attachAuthGuard(buttonId, endpoint, loginMessage, extraHandlers = {}) {
  const button = document.getElementById(buttonId);
  if (!button) return;

  button.addEventListener("click", async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(endpoint, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        Swal.fire({
          icon: "warning",
          title: "Not Logged In",
          text: loginMessage,
          confirmButtonText: "Login",
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = "/login";
          }
        });
        return;
      }

      if (extraHandlers[response.status]) {
        extraHandlers[response.status]();
        return;
      }

      window.location.href = endpoint;
    } catch (error) {
      console.error(`Error checking access for ${endpoint}:`, error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An unexpected error occurred. Please try again later.",
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  attachAuthGuard(
    "essenceCartBtn",
    "/cart",
    "You need to log in to access your cart."
  );

  attachAuthGuard(
    "wishlistBtn",
    "/wishlist",
    "You need to log in to access your wishlist."
  );

  attachAuthGuard(
    "checkoutBtn",
    "/checkout",
    "You need to log in to access your checkout.",
    {
      402: () => {
        Swal.fire({
          icon: "warning",
          title: "Cart is Empty",
          text: "You need to add items to cart to access checkout.",
          confirmButtonText: "Shop Now",
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = "/shop";
          }
        });
      },
    }
  );
});
