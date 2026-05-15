const { createApp } = Vue

createApp({
    data() {
        return {
            // 数据
            introText: '',
            accordionItems: [],
            timelineEvents: [],
            carouselSlides: [],
            realms: [],

            // 表单
            form: {
                name: '',
                email: '',
                realm: '',
                message: ''
            },
            errors: {
                name: '',
                email: '',
                realm: ''
            },
            submitSuccess: false,
            submitFail: false,

            // 视频
            videoPaused: false
        }
    },
    mounted() {
        this.loadData()
    },
    methods: {
        async loadData() {
            try {
                const res = await fetch('data.json')
                const data = await res.json()
                this.introText = data.introText
                this.accordionItems = data.accordionItems
                this.timelineEvents = data.timelineEvents
                this.carouselSlides = data.carouselSlides
                this.realms = data.realms
            } catch (e) {
                console.error(e)
                this.introText = 'Middle-earth is a vast and intricate world created by J.R.R. Tolkien.'
            }
        },
        toggleVideo() {
            const video = document.querySelector('video')
            if (video.paused) {
                video.play()
                video.muted = false
                this.videoPaused = false
            } else {
                video.pause()
                this.videoPaused = true
            }
        },
        handleSubmit() {
            this.submitSuccess = false
            this.submitFail = false
            this.errors = { name: '', email: '', realm: '' }
            let valid = true

            if (!this.form.name || this.form.name.length < 2) {
                this.errors.name = 'Full name is required (min 2 chars).'
                valid = false
            }
            const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRx.test(this.form.email)) {
                this.errors.email = 'Invalid email format.'
                valid = false
            }
            if (!this.form.realm) {
                this.errors.realm = 'Please select a realm.'
                valid = false
            }

            if (valid) {
                this.submitSuccess = true
                this.form = { name: '', email: '', realm: '', message: '' }
                setTimeout(() => (this.submitSuccess = false), 4000)
            } else {
                this.submitFail = true
                setTimeout(() => (this.submitFail = false), 3000)
            }
        }
    }
}).mount('#app')