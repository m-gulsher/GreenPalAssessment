require "active_support/core_ext/integer/time"

Rails.application.configure do
  # Code is not reloaded between requests.
  config.enable_reloading = false

  # Eager load code on boot for better performance.
  config.eager_load = true

  # Full error reports disabled.
  config.consider_all_requests_local = false

  # Enable caching
  config.action_controller.perform_caching = true

  # Serve static assets (Heroku needs this)
  config.public_file_server.enabled = true
  config.public_file_server.headers = {
    "Cache-Control" => "public, max-age=#{1.year.to_i}"
  }

  # Compress JavaScript and CSS
  config.assets.js_compressor = :uglifier
  # config.assets.css_compressor = :sass # optional
  config.assets.compile = false

  # Active Storage (local works temporarily on Heroku)
  config.active_storage.service = :local

  # Force SSL for secure connections
  config.force_ssl = true

  # Log to STDOUT (Heroku)
  config.log_tags = [:request_id]
  config.logger   = ActiveSupport::TaggedLogging.logger(STDOUT)
  config.log_level = ENV.fetch("RAILS_LOG_LEVEL", "info")

  # I18n fallback
  config.i18n.fallbacks = true

  # Do not dump schema after migrations
  config.active_record.dump_schema_after_migration = false

  # Active Record inspection settings
  config.active_record.attributes_for_inspect = [:id]

  # Mailer
  config.action_mailer.default_url_options = { host: "your-app-name.herokuapp.com" }
  # Configure SMTP if needed:
  # config.action_mailer.smtp_settings = {
  #   address: "smtp.example.com",
  #   port: 587,
  #   user_name: Rails.application.credentials.dig(:smtp, :user_name),
  #   password: Rails.application.credentials.dig(:smtp, :password),
  #   authentication: :plain
  # }

  # Skip DNS rebinding protection for Heroku
  # config.hosts.clear
end
