var gulp = require('gulp'); // Keep gulp require

// Load tasks in a specific order
require('./frontend/tasks/helpers');
require('./frontend/tasks/fonts');
require('./frontend/tasks/images');
require('./frontend/tasks/build');      // Defines 'copy-fonts-and-images'
require('./frontend/tasks/stylesheets'); // Defines 'css:debug', 'css:deploy' etc.
require('./frontend/tasks/javascripts'); // Defines 'js:debug', 'js:deploy' etc.
require('./frontend/tasks/karma');

// Define high-level tasks here after all components are loaded
gulp.task('debug', gulp.series(
  'copy-fonts-and-images', // This task is from build.js
  gulp.parallel(
    'css:debug',  // From stylesheets.js
    'js:debug'    // From javascripts.js
  ),
  function mainDebugDone(done) {
    console.log('\n\t--- MAIN DEBUG TASK COMPLETE ---\n');
    done();
  }
));

gulp.task('watch', function watchTask() {
  // Watch SASS files and run css:debug
  gulp.watch(['./frontend/stylesheets/**/*.scss', './frontend/stylesheets/**/*.css'], gulp.series('css:debug'));
  // Watch JS files and run js:debug
  gulp.watch(['./frontend/javascripts/**/*.coffee', './frontend/javascripts/**/*.es6', './frontend/javascripts/**/*.js', './frontend/javascripts/**/*.html'], gulp.series('js:debug'));
  // Watch other potentially relevant files if needed (e.g., images, fonts from build.js)
  gulp.watch(['./frontend/fonts/**/*', './frontend/images/**/*'], gulp.series('copy-fonts-and-images'));
});

gulp.task('default', gulp.series('debug'));
