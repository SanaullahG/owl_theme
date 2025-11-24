(() => {
  // ../owl_theme/owl_theme/public/js/ui/custom_navbar.js
  frappe.ui.toolbar.Toolbar = class CustomNavbar extends frappe.ui.toolbar.Toolbar {
    constructor() {
      super();
      this.changeStyle();
    }
    changeStyle() {
      frappe.db.get_doc("Owl Theme Settings", "Owl Theme Settings").then((doc) => {
        if (doc) {
          $(".navbar.navbar-expand").css("background-color", doc.navbar_background_color);
          $("#navbar-breadcrumbs a").css("background-color", `${doc.navbar_text_color} !important`);
          $(".main-section").css("background-color", doc.main_page_background_color);
          $(".content.page-container").css("background-color", doc.main_page_background_color);
          $(".layout-main-section").css("background-color", doc.main_page_card_container_background_color);
          $(".layout-side-section").css("background-color", doc.sidebar_background_color);
          $(".layout-side-section .sidebar-item-label").css("color", doc.sidebar_text_color);
        }
      }).catch((error) => {
        console.error("Error details:", error);
      });
    }
  };

  // ../owl_theme/owl_theme/public/js/ui/custom_sidebar.js
  frappe.ui.Sidebar = class CustomSidebar extends frappe.ui.Sidebar {
    constructor() {
      super();
      this.changeStyle();
    }
    changeStyle() {
      frappe.db.get_doc("Owl Theme Settings", "Owl Theme Settings").then((doc) => {
        if (doc) {
          $(".body-sidebar").css("background-color", doc.sidebar_background_color);
          $(".standard-sidebar-item .sidebar-item-label").css("color", doc.sidebar_text_color);
        }
      }).catch((error) => {
        console.error("Error details:", error);
      });
    }
  };

  // ../owl_theme/owl_theme/public/js/ui/custom_page.js
  frappe.ui.Page = class CustomPage extends frappe.ui.Page {
    constructor(opts) {
      super(opts);
      this.changeStyle();
    }
    changeStyle() {
      frappe.db.get_doc("Owl Theme Settings", "Owl Theme Settings").then((doc) => {
        if (doc) {
          this.body.css("background-color", doc.list_page_background_color);
          this.main.css("background-color", doc.list_page_background_color);
          $(".primary-action").css("background-color", doc.primary_buttons_background_color);
          $(".primary-action").css("color", doc.primary_buttons_text_color);
          $(".btn-secondary").css("background-color", doc.secondary_buttons_background_color);
          $(".btn-secondary").css("color", doc.secondary_buttons_text_color);
        }
      }).catch((error) => {
        console.error("Error details:", error);
      });
    }
  };

  // ../owl_theme/owl_theme/public/js/ui/custom_form.js
  frappe.ui.form.Form.prototype.setup_std_layout = function() {
    this.form_wrapper = $("<div></div>").appendTo(this.layout_main);
    this.body = $('<div class="std-form-layout"></div>').appendTo(this.form_wrapper);
    this.meta.section_style = "Simple";
    this.layout = new frappe.ui.form.Layout({
      parent: this.body,
      doctype: this.doctype,
      doctype_layout: this.doctype_layout,
      frm: this,
      with_dashboard: true,
      card_layout: true
    });
    this.layout.make();
    this.fields_dict = this.layout.fields_dict;
    this.fields = this.layout.fields_list;
    let dashboard_parent = $('<div class="form-dashboard">');
    let dashboard_added = false;
    if (this.layout.tabs.length) {
      this.layout.tabs.every((tab) => {
        if (tab.df.show_dashboard) {
          tab.wrapper.prepend(dashboard_parent);
          dashboard_added = true;
          return false;
        }
        return true;
      });
      if (!dashboard_added) {
        this.layout.tabs[0].wrapper.prepend(dashboard_parent);
      }
    } else {
      this.layout.wrapper.find(".form-page").prepend(dashboard_parent);
    }
    this.dashboard = new frappe.ui.form.Dashboard(dashboard_parent, this);
    this.tour = new frappe.ui.form.FormTour({
      frm: this
    });
    this.states = new frappe.ui.form.States({
      frm: this
    });
    this.body.css("background", "red !important");
  };

  // ../owl_theme/owl_theme/public/js/ui/custom_widget.js
  frappe.widget.widget_factory.base.prototype.make_widget = function() {
    this.widget = $(`<div class="widget" data-widget-name="${this.name ? this.name : ""}">
        <div class="widget-head">
            <div class="widget-label">
                <div class="widget-title"></div>
                <div class="widget-subtitle"></div>
            </div>
            <div class="widget-control"></div>
        </div>
        <div class="widget-body"></div>
        <div class="widget-footer"></div>
    </div>`);
    this.title_field = this.widget.find(".widget-title");
    this.subtitle_field = this.widget.find(".widget-subtitle");
    this.body = this.widget.find(".widget-body");
    this.action_area = this.widget.find(".widget-control");
    this.head = this.widget.find(".widget-head");
    this.footer = this.widget.find(".widget-footer");
    frappe.db.get_doc("Owl Theme Settings", "Owl Theme Settings").then((doc) => {
      if (doc) {
        this.widget.css("background-color", doc.cards_background_color);
        this.title_field.css("color", doc.cards_title_text_color);
        $(".link-text").css("color", doc.cards_text_color);
      }
    }).catch((error) => {
      console.error("Error details:", error);
    });
    this.refresh();
  };
  frappe.db.get_doc("Owl Theme Settings", "Owl Theme Settings").then((doc) => {
    if (doc) {
      $(".btn-primary").css("background-color", `${doc.primary_buttons_background_color} !important`);
      $(".btn-primary").css("color", `${doc.primary_buttons_text_color} !important`);
      $(".btn-default").css("background-color", `${doc.secondary_buttons_background_color} !important`);
      $(".btn-default").css("color", `${doc.secondary_buttons_text_color} !important`);
    }
  }).catch((error) => {
    console.error("Error details:", error);
  });
})();
//# sourceMappingURL=owl_theme.bundle.PA3242XN.js.map
