var gulp = require('gulp');
var del = require('del');

gulp.task('clean-fonts', function () {
  return del(['./web/public/fonts/**/*']);
});

gulp.task('copy-fonts', gulp.series('clean-fonts', function copyFontsTask() {
  return gulp.src('./frontend/fonts/**/*')
         .pipe(gulp.dest('./web/public/fonts'));
}));
