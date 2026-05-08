import "../app/globals.css";

if (typeof document !== "undefined") {
    document.body.classList.add("antialiased");
}

const preview = {
    parameters: {
        options: {
            storySort: {
                method: "alphabetical",
                order: [
                    "Foundations",
                    "Actions",
                    "Form Controls",
                    "Data Display",
                    "Feedback",
                    "Navigation",
                    "Overlay",
                    "Layout",
                    "Date & Time",
                    "Patterns",
                    "Entities",
                ],
            },
        },
        layout: "padded",
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;
