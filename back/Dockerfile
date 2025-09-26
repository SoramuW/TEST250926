# 何をしているか：
# - PHP 8.3 + Apache の公式イメージをベースにする
FROM php:8.3-apache

# 何をしているか：
# - タイムゾーンを設定（任意）
ENV TZ=Asia/Tokyo

# 何をしているか：
# - パッケージリスト更新 → 必須ライブラリ導入（mbstring用 libonig-dev / zip用 libzip-dev など）
# - PHP拡張（pdo_mysql, zip, mbstring）を有効化
# - Apache の mod_rewrite を有効化（Laravel のフロントコントローラ用）
# - 不要キャッシュ削除でイメージ軽量化
RUN apt-get update \
 && apt-get install -y --no-install-recommends git unzip libzip-dev libonig-dev pkg-config \
 && docker-php-ext-install pdo_mysql zip mbstring \
 && a2enmod rewrite \
 && rm -rf /var/lib/apt/lists/*

# 何をしているか：
# - Composer を別イメージからコピーして使えるようにする
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# 何をしているか：
# - Apache の仮想ホスト設定を Laravel の /public に向ける
COPY .docker/vhost.conf /etc/apache2/sites-available/000-default.conf

# 何をしているか：
# - 作業ディレクトリを Laravel プロジェクトのルートに
WORKDIR /var/www/html
