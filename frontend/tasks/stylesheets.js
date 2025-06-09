var gulp = require('gulp');
var del = require('del');
var gulpSass = require('gulp-sass');
var dartSass = require('sass');
var sass = gulpSass(dartSass);
var concat = require('gulp-concat');
var cssnano = require('gulp-cssnano');
var rename = require('gulp-rename');
var replace = require('gulp-replace');
var insert = require('gulp-insert');
var makeHash = require('./helpers').makeHash;
var applicationTmpCSS = 'application-tmp';
var applicationDebugCss = 'application-debug';
var applicationCSS;
var debug;

gulp.task('set-css-debug', function (done) {
  debug = true;
  done();
});

gulp.task('set-css-deploy', function (done) {
  debug = false;
  done();
});

gulp.task('clean-css', function () {
  return del(['.tmp/css/**/*', './web/public/stylesheets/**/*']);
});

gulp.task('sass', gulp.series('clean-css', function sassTask() {
  return gulp.src('./frontend/stylesheets/**/*.scss')
        .pipe(rename(function (path) {
          path.basename = path.basename.replace('.css.scss', '');
          path.basename = path.basename.replace('.css', '');
        }))
        .pipe(sass({
          includePaths: ['./frontend/stylesheets']
        })
        .on('error', sass.logError))
        .pipe(insert.transform(function (contents, file) {
          return '/* start of file: ' + file.history[0] + ' */\n' + contents + '\n/* end of file: ' + file.history[0] + ' */\n';
        }))
        .pipe(gulp.dest('.tmp/css'));
}));

gulp.task('copy-css-tmp', gulp.series('clean-css', function copyCssTmpTask() {
  return gulp.src('./frontend/stylesheets/**/*.css')
             .pipe(insert.transform(function (contents, file) {
              return '/* start of file: ' + file.history[0] + ' */\n' + contents + '\n/* end of file: ' + file.history[0] + ' */\n';
             }))
             .pipe(gulp.dest('.tmp/css'));
}));

// 'concat-css' depends on 'copy-css-tmp' and 'sass' which can run in parallel after 'clean-css'.
// However, 'copy-css-tmp' and 'sass' tasks already declare dependency on 'clean-css'.
// So, we can list them in parallel.
gulp.task('concat-css', gulp.series(gulp.parallel('copy-css-tmp', 'sass'), function concatCssTask() {
  return gulp.src(['.tmp/css/**/*'])
         .pipe(concat(applicationTmpCSS+".css"))
         .pipe(gulp.dest('.tmp/css'));
}));

gulp.task('hash-css', gulp.series('concat-css', function hashCssTask() {

  var hash = process.env.csshash || makeHash();

  return gulp.src('.tmp/css/'+applicationTmpCSS+'.css')
         .pipe(rename(function (path) {
           path.basename = debug? applicationDebugCss : 'application-' + hash;
           applicationCSS = path.basename;
         }))
         .pipe(gulp.dest('.tmp/css'));
}));

gulp.task('minify-css', gulp.series('concat-css', 'hash-css', function minifyCssTask() {
  var stream = gulp.src('.tmp/css/'+applicationCSS+'.css');
  if (process.env.debug !== 'true') {
    stream.pipe(cssnano({discardComments: {removeAll: true}}));
  }
  stream.pipe(gulp.dest('.tmp/css'));
  return stream;
}));

gulp.task('markup-css-link', gulp.series('hash-css', function markupCssLinkTask() {
  var pattern = /href=\"\/stylesheets\/application(.*)\.css\"/;
  var replacement = 'href="/stylesheets/'+applicationCSS+'.css"';

  return gulp.src('./web/app/views/**/*.html.erb')
         .pipe(replace(pattern, replacement))
         .pipe(gulp.dest('./web/app/views'));
}));

gulp.task('css:debug', gulp.series(
  'copy-fonts-and-images', // Runs first (defined in build.js)
  'set-css-debug',         // Sets a flag
  'clean-css',             // Cleans directories
  'concat-css',            // Compiles, concats (depends on clean-css, sass, copy-css-tmp)
  'markup-css-link',       // Modifies .erb files (depends on hash-css which depends on concat-css)
  function cssDebugFinalTask() {
    return gulp.src('.tmp/css/'+applicationCSS+'.css')
           .pipe(gulp.dest('./web/public/stylesheets'));
  }
));

gulp.task('css:deploy', gulp.series(
  'copy-fonts-and-images',
  'set-css-deploy',
  'clean-css',
  'concat-css', // This will trigger sass and copy-css-tmp after clean-css
  'minify-css', // Depends on concat-css and hash-css
  'markup-css-link', // Depends on hash-css
  function cssDeployFinalTask() {
    return gulp.src('.tmp/css/'+applicationCSS+'.css')
           .pipe(gulp.dest('./web/public/stylesheets'));
  }
));

// NOTE: Make sure VPN is connected and sshpass is installed on your system
// Usage:
//
//       host=10.0.2.199 csshash=fcf0da2a986a77c49089c356075f71 user=root password=chaipcr gulp css:upload
//
// where hash is the remote hash of application-[hash].js file
// var shell = require('shelljs');
// gulp.task('css:upload', gulp.series('minify-css', function cssUploadTask(done) {
//   var host = process.env.host || '10.0.2.199';
//   var user = process.env.user || 'root';
//   var password = process.env.password || 'chaipcr';
//   var file = '.tmp/css/'+applicationCSS+'.css';
//   var _hash_ = process.env.csshash || '031a8120906bfcf9fa6281587c5be3';
//   var remote_file = '/root/chaipcr/web/public/stylesheets/application-'+_hash_+'.css';
//   var command = 'sshpass -p \''+password+'\' scp '+file+' '+user+'@'+host+':'+remote_file;
//   console.log('Running: \n' + command.replace(password, '*******'));
//
//   shell.exec(command, {async:true, silent: true}, done);
// }));