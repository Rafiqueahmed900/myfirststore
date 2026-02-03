
export const FEATURES = {
  wishlist: true,
  returns: true,
  coupons: false, // Hidden feature
  reviews: true,
  flashSales: true
};

export const isFeatureEnabled = (feature: keyof typeof FEATURES) => {
  return FEATURES[feature];
};
