var gulp = require('gulp');
var del = require('del');

gulp.task('clean-images', function () {
  return del(['./web/public/images/**/*']);
});

gulp.task('copy-images', gulp.series('clean-images', function copyImagesTask() {
  return gulp.src('./frontend/images/**/*')
         .pipe(gulp.dest('./web/public/images'));
}));
