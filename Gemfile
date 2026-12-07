# 配置 Ruby 的默认编码为 UTF-8，确保在处理文本时不会出现编码问题
Encoding.default_external = Encoding::UTF_8
Encoding.default_internal = Encoding::UTF_8

source "https://rubygems.org"
# source "https://mirrors.aliyun.com/rubygems/"

gem "jekyll"
gem "bigdecimal"
# 必要时用rbenv指定工程使用的ruby版本，与系统级版本分离
# ruby '3.0.0', :patchlevel => '0'

group :jekyll_plugins do
  gem "kramdown"
  gem "jekyll-sitemap"
  gem "jekyll-feed"
  gem "jekyll-redirect-from"
  gem "jekyll-paginate-v2"
  gem "logger"
  gem "csv"
  gem "ostruct"
  gem "base64"
end