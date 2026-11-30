const topicSections = document.querySelectorAll(".topic-detail");
const topicButtons = document.querySelectorAll(".topic-menu a");
const topicMenu = document.querySelector(".topic-menu");

function highlightCurrentTopic() {

    let currentTopic = "";

    topicSections.forEach((section) => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= window.innerHeight * 0.35) {
            currentTopic = section.id;
        }

    });

    topicButtons.forEach((button) => {
        if (currentTopic) {
            const activeButton = document.querySelector(
                `.topic-menu a[href="#${currentTopic}"]`
            );

        if (activeButton) {
            const menu = document.querySelector(".topic-menu");

            const buttonCenter =
                 activeButton.offsetLeft + activeButton.offsetWidth / 2;
            const menuCenter = menu.clientWidth / 2;
            const targetScroll = buttonCenter - menuCenter;
            menu.scrollTo({
                left: Math.max(
                    0,
                    Math.min(
                        targetScroll,
                        menu.scrollWidth - menu.clientWidth
                    )
                ),
                behavior: "smooth"
            });
            
            menu.scrollLeft =
                activeButton.offsetLeft -
                menu.offsetLeft -
                (menu.clientWidth / 2) +
                (activeButton.clientWidth / 2);

        }//
        }//

        const isActive=
            button.getAttribute("href") === "#" + currentTopic;

        button.classList.toggle("active", isActive);
        
        if (isActive) {
            // Define buttonRect and menuRect before using them
            const buttonRect = button.getBoundingClientRect();
            const menuRect = topicMenu.getBoundingClientRect();

            //Check whether the active button is outside the visible menu.
            if (
                buttonRect.left < menuRect.left ||
                buttonRect.right > menuRect.right
            ){
                topicMenu.scrollTo({
                    left: button.offsetLeft -
                          topicMenu.offsetLeft -
                          (topicMenu.clientWidth - button.offsetWidth) / 2,
                    behavior:"smooth"
                });
            }
        }

    });
}
window.addEventListener("scroll", highlightCurrentTopic);
highlightCurrentTopic();