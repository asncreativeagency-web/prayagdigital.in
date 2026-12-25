const hiddenRoutes = new Set([
  '/home-creative-agency',
  '/home-modern-studio',
  '/home-personal',
  '/home-main',
  '/page-team-details',
  '/project-details',
  '/portfolio-gallery',
  '/portfolio-creative',
  '/portfolio-creative-carousel',
]);

export default defineNuxtRouteMiddleware((to) => {
  const normalizedPath = to.path.length > 1 ? to.path.replace(/\/+$/, '') : to.path;
  if (hiddenRoutes.has(normalizedPath)) {
    return navigateTo('/');
  }
});
