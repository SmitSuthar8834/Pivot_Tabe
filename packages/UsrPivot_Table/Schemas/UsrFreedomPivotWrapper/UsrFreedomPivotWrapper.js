 /* Declare the AMD module. */
define("UsrFreedomPivotWrapper",
  ["@creatio-devkit/common", "Base7xViewElement"],
  function (sdk, Base7xViewElement) {

  /* Declare a "UsrFreedomPivotModule" class. */
  class UsrFreedomPivotWrapper extends Base7xViewElement {

    // ===== Inputs from Freedom =====

    set entitySchemaName(value) {
      this._entitySchemaName = value;
      this._init();
    }

    get entitySchemaName() {
      return this._entitySchemaName;
    }

    set pivotConfig(value) {
      this._pivotConfig = value;
      this._init();
    }

    get pivotConfig() {
      return this._pivotConfig;
    }

    set filters(value) {
      this._filters = value;
      this._applyFilters();
    }

    get filters() {
      return this._filters;
    }

    constructor() {
      super("FreedomPivot");
    }

    // ===== Core =====

    _init() {
      if (!this._entitySchemaName || !this._pivotConfig) {
        return;
      }

      this.initContext(() => {
        this._moduleId = this.sandbox.id + "_UsrFreedomPivot";
        this._loadPivotModule();
      });
    }

    _loadPivotModule() {
      this._moduleId = this.sandbox.loadModule("PivotDashboardGridModule", {
        id: this._moduleId,
        renderTo: this._renderTo,
        instanceConfig: {
          entitySchemaName: this._entitySchemaName,
          pivotTableConfig: this._pivotConfig,
          isSchemaConfigInitialized: true,
          useHistoryState: false,
          showMask: true
        }
      });
    }

    _applyFilters() {
      if (!this._moduleId || !this._filters) {
        return;
      }

      this.sandbox.publish("UpdateFilter", this._filters);
    }

    disconnectedCallback() {
      this.sandbox.unloadModule(this._moduleId, this._renderTo);
    }
  }

  /* Register the web component. */
  customElements.define("usr-freedom-pivot", UsrFreedomPivotModule);

  /* Register as Freedom visual element. */
  sdk.registerViewElement({
    type: "usr.FreedomPivot",
    selector: "usr-freedom-pivot",
    inputs: {
      entitySchemaName: {},
      pivotConfig: {},
      filters: {}
    }
  });

  return Terrasoft.UsrFreedomPivotModule;
});
