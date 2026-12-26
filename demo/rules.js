/* New portfolio demonstration of selected documented rules; not native Softr source. */
(function (root) {
  const roles = ["Administrator", "Staff", "Veterinarian", "Animal Control Officer", "Adopter"];
  const statuses = ["Not Fit", "Pre-Listing", "Current", "Adopted", "Removed"];
  const canIntake = role => ["Administrator","Staff","Animal Control Officer"].includes(role);
  const canReview = role => ["Administrator","Staff"].includes(role);
  const medicalAccess = role => ["Administrator","Veterinarian"].includes(role) ? "edit" : role === "Staff" ? "view" : "none";
  const publicListing = animal => animal.status === "Current";
  const availableOptions = options => options.filter(o => o.active);
  const canApprove = (role, checks) => canReview(role) && ["suitability","references","compatibility"].every(key => checks[key] === true);
  // Illustrative transition subset, intentionally not a comprehensive lifecycle engine.
  function nextStatus(role, animal, action) {
    if (action === "clear" && medicalAccess(role) === "edit" && animal.status === "Not Fit") return "Pre-Listing";
    if (action === "publish" && canReview(role) && animal.status === "Pre-Listing") return "Current";
    return animal.status;
  }
  const api = {roles,statuses,canIntake,canReview,medicalAccess,publicListing,availableOptions,canApprove,nextStatus};
  if (typeof module !== "undefined" && module.exports) module.exports=api;
  else root.ShelterRules=api;
})(typeof window !== "undefined" ? window : this);
