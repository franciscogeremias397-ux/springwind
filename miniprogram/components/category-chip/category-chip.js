Component({
    properties: {
        label: String,
        value: String,
        icon: String,
        selected: Boolean
    },
    methods: {
        handleTap() {
            this.triggerEvent('select', { value: this.data.value });
        }
    }
});
